
const express = require('express');
const router = express.Router();
let { usuarios } = require('../db');

// GET /api/usuarios
router.get('/', (req, res) => {
  res.json(usuarios);
});

// GET /api/usuarios/:id
router.get('/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (usuario) {
    res.json(usuario);
  } else {
    res.status(404).json({ message: 'Usuario no encontrado' });
  }
});

// POST /api/usuarios
router.post('/', (req, res) => {
  const { nombre, email, password, rol } = req.body;
  if (!nombre || !email || !password || !rol) {
    return res.status(400).json({ message: 'Todos los campos son requeridos' });
  }
  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre,
    email,
    password,
    rol
  };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

module.exports = router;
