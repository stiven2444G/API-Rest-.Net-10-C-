using System.Data.Common;
using MySqlConnector;
using Npgsql;

namespace JobsApi.Data;

public class Database
{
    private readonly string _connectionString;

    public bool IsMySql { get; }

    public Database(IConfiguration configuration)
    {
        var provider = configuration["DatabaseProvider"] ?? "MySql";

        IsMySql = provider.Equals(
            "MySql",
            StringComparison.OrdinalIgnoreCase
        );

        _connectionString = configuration.GetConnectionString(provider)
            ?? throw new InvalidOperationException(
                $"No se encontró la cadena de conexión para {provider}."
            );
    }

    public async Task<DbConnection> OpenConnectionAsync()
    {
        DbConnection connection = IsMySql
            ? new MySqlConnection(_connectionString)
            : new NpgsqlConnection(_connectionString);

        try
        {
            await connection.OpenAsync();
            return connection;
        }
        catch
        {
            await connection.DisposeAsync();
            throw;
        }
    }
}