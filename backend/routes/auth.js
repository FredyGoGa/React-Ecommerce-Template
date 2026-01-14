const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verificarToken } = require('../middleware/auth');

// Rutas públicas
router.post('/registrar', authController.registrar);
router.post('/login', authController.login);

// Rutas privadas
router.get('/me', verificarToken, authController.obtenerUsuario);
router.put('/perfil', verificarToken, authController.actualizarPerfil);
router.put('/password', verificarToken, authController.cambiarPassword);

// Rutas admin
router.get('/usuarios', verificarToken, authController.obtenerUsuarios);
router.put('/:usuarioId/desactivar', verificarToken, authController.desactivarUsuario);

module.exports = router;
