using System.Data.Common;
using JobsApi.Data;
using JobsApi.Models;

namespace JobsApi.Repositories;

public class JobRepository(Database db)
{
    private const string SelectJobs = """
        SELECT
            j.id,
            j.title,
            j.type,
            j.description,
            j.location,
            j.salary,
            c.name,
            c.description,
            c.contact_email,
            c.contact_phone
        FROM jobs j
        INNER JOIN companies c ON c.id = j.company_id
        """;

    // CONSULTAR TODOS LOS EMPLEOS
    public async Task<List<Job>> GetAllAsync(
        int page = 1,
        int perPage = 10)
    {
        var jobs = new List<Job>();

        await using var connection =
            await db.OpenConnectionAsync();

        await using var command = CreateCommand(
            connection,
            SelectJobs + " ORDER BY j.id LIMIT @limit OFFSET @offset"
        );

        AddParameter(command, "@limit", perPage);
        AddParameter(command, "@offset", (page - 1) * perPage);

        await using var reader =
            await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            jobs.Add(ReadJob(reader));
        }

        return jobs;
    }

    // CONSULTAR UN EMPLEO POR ID
    public async Task<Job?> GetByIdAsync(int id)
    {
        await using var connection =
            await db.OpenConnectionAsync();

        await using var command = CreateCommand(
            connection,
            SelectJobs + " WHERE j.id = @id"
        );

        AddParameter(command, "@id", id);

        await using var reader =
            await command.ExecuteReaderAsync();

        return await reader.ReadAsync()
            ? ReadJob(reader)
            : null;
    }

    // CREAR UN EMPLEO Y SU EMPRESA
    public async Task<Job> CreateAsync(Job job)
    {
        await using var connection =
            await db.OpenConnectionAsync();

        await using var transaction =
            await connection.BeginTransactionAsync();

        await using var companyCommand = CreateCommand(
            connection,
            WithNewId("""
                INSERT INTO companies
                    (name, description, contact_email, contact_phone)
                VALUES
                    (@name, @description, @contact_email, @contact_phone)
                """),
            transaction
        );

        AddCompanyParameters(companyCommand, job.Company);

        var companyId = Convert.ToInt32(
            await companyCommand.ExecuteScalarAsync()
        );

        await using var jobCommand = CreateCommand(
            connection,
            WithNewId("""
                INSERT INTO jobs
                    (title, type, description, location, salary, company_id)
                VALUES
                    (@title, @type, @description, @location, @salary, @company_id)
                """),
            transaction
        );

        AddJobParameters(jobCommand, job);
        AddParameter(jobCommand, "@company_id", companyId);

        var jobId = Convert.ToInt32(
            await jobCommand.ExecuteScalarAsync()
        );

        await transaction.CommitAsync();

        job.Id = jobId;

        return job;
    }

    // ACTUALIZAR UN EMPLEO Y SU EMPRESA
    public async Task<bool> UpdateAsync(int id, Job job)
    {
        await using var connection =
            await db.OpenConnectionAsync();

        await using var transaction =
            await connection.BeginTransactionAsync();

        // Comprobar que el empleo existe.
        await using var checkCommand = CreateCommand(
            connection,
            """
            SELECT company_id FROM jobs
            WHERE id = @id
            FOR UPDATE
            """,
            transaction
        );

        AddParameter(checkCommand, "@id", id);

        var result = await checkCommand.ExecuteScalarAsync();

        if (result is null || result == DBNull.Value)
        {
            await transaction.RollbackAsync();
            return false;
        }

        var companyId = Convert.ToInt32(result);

        // Actualizar el empleo.
        await using var jobCommand = CreateCommand(
            connection,
            """
            UPDATE jobs
            SET
                title = @title,
                type = @type,
                description = @description,
                location = @location,
                salary = @salary
            WHERE id = @id
            """,
            transaction
        );

        AddJobParameters(jobCommand, job);
        AddParameter(jobCommand, "@id", id);

        await jobCommand.ExecuteNonQueryAsync();

        // Actualizar la empresa relacionada.
        await using var companyCommand = CreateCommand(
            connection,
            """
            UPDATE companies
            SET
                name = @name,
                description = @description,
                contact_email = @contact_email,
                contact_phone = @contact_phone
            WHERE id = @company_id
            """,
            transaction
        );

        AddCompanyParameters(companyCommand, job.Company);
        AddParameter(companyCommand, "@company_id", companyId);

        await companyCommand.ExecuteNonQueryAsync();

        await transaction.CommitAsync();

        job.Id = id;

        return true;
    }

    // ELIMINAR UN EMPLEO Y SU EMPRESA
    public async Task<bool> DeleteAsync(int id)
    {
        await using var connection =
            await db.OpenConnectionAsync();

        await using var command = CreateCommand(
            connection,
            """
            DELETE FROM companies
            WHERE id = (
                SELECT company_id
                FROM jobs
                WHERE id = @id
            )
            """
        );

        AddParameter(command, "@id", id);

        var affectedRows =
            await command.ExecuteNonQueryAsync();

        return affectedRows > 0;
    }

    // CONVERTIR EL RESULTADO SQL EN UN OBJETO JOB
    private static Job ReadJob(DbDataReader reader)
    {
        return new Job
        {
            Id = reader.GetInt32(0),
            Title = reader.GetString(1),
            Type = reader.GetString(2),

            Description = reader.IsDBNull(3)
                ? null
                : reader.GetString(3),

            Location = reader.GetString(4),
            Salary = reader.GetString(5),

            Company = new Company
            {
                Name = reader.GetString(6),

                Description = reader.IsDBNull(7)
                    ? null
                    : reader.GetString(7),

                ContactEmail = reader.GetString(8),

                ContactPhone = reader.IsDBNull(9)
                    ? null
                    : reader.GetString(9)
            }
        };
    }

    // CREAR UN COMANDO SQL
    private static DbCommand CreateCommand(
        DbConnection connection,
        string sql,
        DbTransaction? transaction = null)
    {
        var command = connection.CreateCommand();

        command.CommandText = sql;
        command.Transaction = transaction;

        return command;
    }

    // AGREGAR UN PARÁMETRO SQL
    private static void AddParameter(
        DbCommand command,
        string name,
        object? value)
    {
        var parameter = command.CreateParameter();

        parameter.ParameterName = name;
        parameter.Value = value ?? DBNull.Value;

        command.Parameters.Add(parameter);
    }

    // RECUPERAR EL ID GENERADO
    private string WithNewId(string sql)
    {
        return db.IsMySql
            ? sql + "; SELECT LAST_INSERT_ID();"
            : sql + " RETURNING id;";
    }

    // PARÁMETROS DEL EMPLEO
    private static void AddJobParameters(
        DbCommand command,
        Job job)
    {
        AddParameter(command, "@title", job.Title);
        AddParameter(command, "@type", job.Type);
        AddParameter(command, "@description", job.Description);
        AddParameter(command, "@location", job.Location);
        AddParameter(command, "@salary", job.Salary);
    }

    // PARÁMETROS DE LA EMPRESA
    private static void AddCompanyParameters(
        DbCommand command,
        Company company)
    {
        AddParameter(command, "@name", company.Name);
        AddParameter(command, "@description", company.Description);
        AddParameter(command, "@contact_email", company.ContactEmail);
        AddParameter(command, "@contact_phone", company.ContactPhone);
    }
}