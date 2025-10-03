
// Simulación de base de datos en memoria
let usuarios = [
  { id: 1, nombre: 'Juan Perez', email: 'juan.perez@example.com', password: '123', rol: 'Estudiante' },
  { id: 2, nombre: 'Ana Gomez', email: 'ana.gomez@example.com', password: '123', rol: 'Profesor' },
  { id: 3, nombre: 'Admin', email: 'admin@example.com', password: 'admin', rol: 'Administrador' }
];

let cursos = [
  { id: 1, nombre: 'Matemáticas Básicas', descripcion: 'Curso de introducción a las matemáticas.' },
  { id: 2, nombre: 'Historia Universal', descripcion: 'Un recorrido por la historia del mundo.' }
];

module.exports = {
  usuarios,
  cursos
};
