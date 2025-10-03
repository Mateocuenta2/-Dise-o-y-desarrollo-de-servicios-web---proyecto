
# Documentación de la API - EduSync

Esta es la documentación para los servicios web del proyecto EduSync. La API permite realizar operaciones básicas sobre usuarios y cursos.

---

## Autenticación

### Iniciar Sesión

- **Endpoint:** `POST /api/auth/login`
- **Descripción:** Autentica a un usuario en el sistema.
- **Cuerpo de la solicitud (Body):**
  ```json
  {
    "email": "juan.perez@example.com",
    "password": "123"
  }
  ```
- **Respuesta exitosa (200 OK):**
  ```json
  {
    "message": "Inicio de sesión exitoso",
    "usuario": {
      "id": 1,
      "nombre": "Juan Perez",
      "email": "juan.perez@example.com",
      "rol": "Estudiante"
    },
    "token": "simulated-jwt-token"
  }
  ```

---

## Usuarios

### Obtener todos los usuarios

- **Endpoint:** `GET /api/usuarios`
- **Descripción:** Devuelve una lista de todos los usuarios.

### Obtener un usuario por ID

- **Endpoint:** `GET /api/usuarios/:id`
- **Descripción:** Devuelve un usuario específico.

### Crear un nuevo usuario

- **Endpoint:** `POST /api/usuarios`
- **Descripción:** Registra un nuevo usuario en el sistema.
- **Cuerpo de la solicitud (Body):**
  ```json
  {
    "nombre": "Nuevo Usuario",
    "email": "nuevo@example.com",
    "password": "newpass",
    "rol": "Estudiante"
  }
  ```

---

## Cursos

### Obtener todos los cursos

- **Endpoint:** `GET /api/cursos`
- **Descripción:** Devuelve una lista de todos los cursos.

### Obtener un curso por ID

- **Endpoint:** `GET /api/cursos/:id`
- **Descripción:** Devuelve un curso específico.

### Crear un nuevo curso

- **Endpoint:** `POST /api/cursos`
- **Descripción:** Crea un nuevo curso. (Generalmente rol de Administrador o Profesor).
- **Cuerpo de la solicitud (Body):**
  ```json
  {
    "nombre": "Nuevo Curso de Programación",
    "descripcion": "Aprende a programar desde cero."
  }
  ```
