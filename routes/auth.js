
const express = require('express');
const router = express.Router();
const { usuarios } = require('../db');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos.' });
  }

  const usuario = usuarios.find(u => u.email === email && u.password === password);

  if (usuario) {
    // En una aplicación real, aquí se generaría un token (JWT)
    res.json({
      message: 'Inicio de sesión exitoso',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      },
      token: 'simulated-jwt-token' // Token simulado
    });
  } else {
    res.status(401).json({ message: 'Credenciales inválidas' });
  }
});

module.exports = router;
