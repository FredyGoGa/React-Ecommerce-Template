const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { verificarToken, esAdmin } = require('../middleware/auth');

// Rutas de pago
router.post('/crear-preferencia', verificarToken, paymentController.crearPreferencia);
router.post('/webhook', paymentController.webhook);
router.post('/test-webhook', paymentController.testWebhook); // Solo desarrollo
router.get('/estado/:pedidoId', verificarToken, paymentController.obtenerEstadoPago);

module.exports = router;
