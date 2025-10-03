
const express = require('express');
const router = express.Router();
let { cursos } = require('../db');

// GET /api/cursos
router.get('/', (req, res) => {
  res.json(cursos);
});

// GET /api/cursos/:id
router.get('/:id', (req, res) => {
  const curso = cursos.find(c => c.id === parseInt(req.params.id));
  if (curso) {
    res.json(curso);
  } else {
    res.status(404).json({ message: 'Curso no encontrado' });
  }
});

// POST /api/cursos
router.post('/', (req, res) => {
  const { nombre, descripcion } = req.body;
   if (!nombre || !descripcion) {
    return res.status(400).json({ message: 'Nombre y descripción son requeridos' });
  }
  const nuevoCurso = {
    id: cursos.length + 1,
    nombre,
    descripcion
  };
  cursos.push(nuevoCurso);
  res.status(201).json(nuevoCurso);
});

module.exports = router;
