# Sistema de Login - .NET + MySQL + Angular

## 1. Project Overview

- **Project Name**: Estetica Login System
- **Type**: Full-stack Web Application
- **Core Functionality**: Sistema de autenticación con roles, JWT tokens, y protección de rutas
- **Target Users**: Usuarios del sistema de estética (admin, empleado, cliente)

## 2. Technical Stack

### Backend
- **Framework**: ASP.NET Core 8.0
- **Database**: MySQL con Entity Framework Core
- **Authentication**: JWT Bearer Tokens
- **Architecture**: Clean Architecture (Domain, Application, Infrastructure, Presentation)

### Frontend
- **Framework**: Angular 17+
- **UI**: Componentes propios con Angular Material
- **State Management**: Servicios con BehaviorSubject
- **HTTP**: HttpClient con interceptors

## 3. Project Structure

```
estetica/
├── backend/
│   ├── src/
│   │   ├── Domain/           # Entidades, interfaces
│   │   ├── Application/      # DTOs, servicios, casos de uso
│   │   ├── Infrastructure/    # DbContext, repositorios
│   │   └── Presentation/      # Controllers, API
│   └── tests/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/          # Guards, interceptors, servicios globales
│   │   │   ├── features/     # Módulos de características
│   │   │   │   ├── auth/     # Login, register
│   │   │   │   └── dashboard/# Panel principal
│   │   │   ├── shared/       # Componentes, pipes, directivas
│   │   │   └── layout/       # Header, sidebar, footer
│   │   └── environments/
│   └── angular.json
└── database/
    └── scripts/
```

## 4. Database Schema

### Tabla: users
| Column | Type | Constraints |
|--------|------|-------------|
| id | INT | PK, AUTO_INCREMENT |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| nombre | VARCHAR(100) | NOT NULL |
| role | ENUM('admin', 'empleado', 'cliente') | NOT NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | ON UPDATE CURRENT_TIMESTAMP |
| is_active | BOOLEAN | DEFAULT TRUE |

## 5. API Endpoints

### Auth Controller
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/me` - Obtener usuario actual
- `POST /api/auth/refresh` - Refrescar token

### Users Controller
- `GET /api/users` - Listar usuarios (solo admin)
- `GET /api/users/{id}` - Obtener usuario por ID
- `PUT /api/users/{id}` - Actualizar usuario
- `DELETE /api/users/{id}` - Eliminar usuario (solo admin)

## 6. Security Features

- Passwords encriptadas con BCrypt
- JWT tokens con expiración (1 hora)
- Refresh tokens (7 días)
- Protección contra ataques de fuerza bruta
- CORS configurado
- HTTPS en producción
- Sanitización de inputs

## 7. Roles y Permisos

| Rol | Permisos |
|-----|----------|
| admin | Acceso total, gestión de usuarios |
| empleado | Acceso a funcionalidades de trabajo |
| cliente | Solo ver su perfil y citas |

## 8. Frontend Features

- Login con validación de formularios
- Interceptor para automáticamente agregar token
- Guard para proteger rutas según rol
- Manejo de errores centralizado
- Loading states
- Persistencia de sesión

## 9. Acceptance Criteria

1. El usuario puede iniciar sesión con email y contraseña
2. El sistema retorna JWT token válido
3. El frontend guarda el token en localStorage
4. Las rutas protegidas requieren autenticación
5. Diferentes vistas según el rol del usuario
6. El logout invalida la sesión
7. El token se envía en cada request automáticamente