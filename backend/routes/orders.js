const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verificarToken, esAdmin } = require('../middleware/auth');

// Rutas privadas (usuario autenticado)
// ⚠️ IMPORTANTE: Las rutas específicas ANTES de las genéricas (:id)
router.post('/', verificarToken, orderController.crearPedido);
router.get('/mis-pedidos', verificarToken, orderController.obtenerMisPedidos);
router.get('/:id', verificarToken, orderController.obtenerPedidoPorId);
router.put('/:id/estado', verificarToken, esAdmin, orderController.actualizarEstadoPedido);
router.put('/:id/cancelar', verificarToken, orderController.cancelarPedido);

// Rutas admin
router.get('/', verificarToken, esAdmin, orderController.obtenerTodosPedidos);

// Ruta adicional (menos prioritaria)
router.get('/usuario/:usuarioId', verificarToken, orderController.obtenerPedidosUsuario);

module.exports = router;
