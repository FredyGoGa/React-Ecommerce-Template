const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { verificarToken, esAdmin } = require('../middleware/auth');

// Rutas de pago
router.post('/crear', verificarToken, paymentController.crearPago);
router.get('/webhook', paymentController.webhookPago);
router.get('/estado/:paymentId', verificarToken, paymentController.obtenerEstadoPago);

// Rutas admin
router.get('/usuario/:usuarioId', verificarToken, esAdmin, paymentController.obtenerPagosPorUsuario);
router.get('/', verificarToken, esAdmin, paymentController.obtenerTodosPagos);

module.exports = router;
