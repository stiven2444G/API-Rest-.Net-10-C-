-- ==========================================
-- SIRIUSJOBS - CHECKPOINT 3
-- Base de datos MySQL / MariaDB
-- ==========================================

CREATE DATABASE IF NOT EXISTS sirius_jobs_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE sirius_jobs_db;

-- ==========================================
-- TABLA DE EMPRESAS
-- ==========================================

CREATE TABLE companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    contact_email VARCHAR(150) NOT NULL,
    contact_phone VARCHAR(30)
) ENGINE=InnoDB;

-- ==========================================
-- TABLA DE EMPLEOS
-- ==========================================

CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    type VARCHAR(20) NOT NULL,
    description TEXT,
    location VARCHAR(120) NOT NULL,
    salary VARCHAR(30) NOT NULL,
    company_id INT NOT NULL,

    FOREIGN KEY (company_id)
        REFERENCES companies(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- DATOS INICIALES
-- EMPRESAS
-- ==========================================

START TRANSACTION;

INSERT INTO companies
(name, description, contact_email, contact_phone)
VALUES
(
    'SiriusCode',
    'Empresa especializada en desarrollo de software.',
    'contacto@siriuscode.example',
    '3000000001'
),
(
    'NovaTech',
    'Empresa dedicada a soluciones tecnologicas.',
    'contacto@novatech.example',
    '3000000002'
),
(
    'Digital Solutions',
    'Empresa enfocada en desarrollo web.',
    'contacto@digitalsolutions.example',
    '3000000003'
),
(
    'Cloud Systems',
    'Empresa especializada en infraestructura digital.',
    'contacto@cloudsystems.example',
    '3000000004'
),
(
    'Infinity Software',
    'Empresa dedicada al desarrollo de aplicaciones.',
    'contacto@infinitysoftware.example',
    '3000000005'
);

-- ==========================================
-- DATOS INICIALES
-- EMPLEOS
-- ==========================================

INSERT INTO jobs
(title, type, description, location, salary, company_id)
VALUES
(
    'Desarrollador React',
    'Full-Time',
    'Desarrollo de interfaces web utilizando React.',
    'Bogota, Colombia',
    '$4.000.000 COP',
    1
),
(
    'Desarrollador Backend C#',
    'Full-Time',
    'Desarrollo de API REST utilizando C# y .NET.',
    'Medellin, Colombia',
    '$5.000.000 COP',
    2
),
(
    'Desarrollador Frontend',
    'Part-Time',
    'Creacion de interfaces utilizando HTML, CSS y JavaScript.',
    'Cali, Colombia',
    '$2.500.000 COP',
    3
),
(
    'Administrador de bases de datos',
    'Full-Time',
    'Administracion de bases de datos MySQL y PostgreSQL.',
    'Ibague, Colombia',
    '$4.500.000 COP',
    4
),
(
    'Desarrollador Full Stack',
    'Full-Time',
    'Desarrollo de aplicaciones frontend y backend.',
    'Remoto, Colombia',
    '$6.000.000 COP',
    5
);

COMMIT;