-- Base de datos para el sistema de estética
CREATE DATABASE IF NOT EXISTS estetica_db;
USE estetica_db;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    role ENUM('Admin', 'Empleado', 'Cliente') NOT NULL DEFAULT 'Cliente',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar usuario admin inicial (password: admin123)
-- Email: admin@estetica.com
-- Password hash generado con BCrypt (work factor 12)
INSERT INTO users (email, password_hash, nombre, role, is_active) VALUES
('admin@estetica.com', '$2a$12$/HDqvPTxr9BRz42qW3OWcOTuK7se5OKhkmaaRH14kFjQ2yMmZSUSu', 'Administrador', 'Admin', TRUE),
('empleado@estetica.com', '$2a$12$/HDqvPTxr9BRz42qW3OWcOTuK7se5OKhkmaaRH14kFjQ2yMmZSUSu', 'Empleado Demo', 'Empleado', TRUE),
('cliente@estetica.com', '$2a$12$/HDqvPTxr9BRz42qW3OWcOTuK7se5OKhkmaaRH14kFjQ2yMmZSUSu', 'Cliente Demo', 'Cliente', TRUE);

-- NOTA: La contraseña es "admin123" para todos los usuarios de prueba
-- Puedes cambiarla después del primer login