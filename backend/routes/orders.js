const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verificarToken, esAdmin } = require('../middleware/auth');

// Rutas privadas (usuario autenticado)
router.post('/', verificarToken, orderController.crearPedido);
router.get('/usuario/:usuarioId', verificarToken, orderController.obtenerPedidosUsuario);
router.get('/:id', verificarToken, orderController.obtenerPedidoPorId);
router.put('/:id/estado', verificarToken, esAdmin, orderController.actualizarEstadoPedido);
router.put('/:id/cancelar', verificarToken, orderController.cancelarPedido);

// Rutas admin
router.get('/', verificarToken, esAdmin, orderController.obtenerTodosPedidos);

module.exports = router;
