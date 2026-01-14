const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { verificarToken, esAdmin } = require('../middleware/auth');

// Rutas públicas
router.get('/todos', productController.obtenerProductos);
router.get('/categorias', productController.obtenerCategorias);
router.get('/categoria/:categoria', productController.obtenerPorCategoria);
router.get('/:id', productController.obtenerProductoPorId);

// Rutas privadas (Admin)
router.post('/', verificarToken, esAdmin, productController.crearProducto);
router.put('/:id', verificarToken, esAdmin, productController.actualizarProducto);
router.delete('/:id', verificarToken, esAdmin, productController.eliminarProducto);

module.exports = router;
