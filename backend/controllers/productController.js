const Product = require('../models/Product');

// Obtener todos los productos
exports.obtenerProductos = async (req, res) => {
  try {
    const { categoria, ordenar } = req.query;
    let filtro = { activo: true };
    
    if (categoria) {
      filtro.categoria = categoria;
    }
    
    let query = Product.find(filtro);
    
    if (ordenar === 'precio-asc') {
      query = query.sort({ precio: 1 });
    } else if (ordenar === 'precio-desc') {
      query = query.sort({ precio: -1 });
    } else if (ordenar === 'rating') {
      query = query.sort({ rating: -1 });
    }
    
    const productos = await query;
    
    res.json({
      success: true,
      total: productos.length,
      productos
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener producto por ID
exports.obtenerProductoPorId = async (req, res) => {
  try {
    const producto = await Product.findById(req.params.id);
    
    if (!producto) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }
    
    res.json({ success: true, producto });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener productos por categoría
exports.obtenerPorCategoria = async (req, res) => {
  try {
    const { categoria } = req.params;
    const productos = await Product.find({ categoria, activo: true });
    
    res.json({
      success: true,
      categoria,
      total: productos.length,
      productos
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Crear producto (Admin)
exports.crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, categoria, precio, stock, imagen, gradoAlcohol, volumen, marca } = req.body;
    
    if (!nombre || !categoria || !precio) {
      return res.status(400).json({ success: false, error: 'Faltan campos requeridos' });
    }
    
    const nuevoProducto = new Product({
      nombre,
      descripcion,
      categoria,
      precio,
      stock,
      imagen,
      gradoAlcohol,
      volumen,
      marca
    });
    
    await nuevoProducto.save();
    
    res.status(201).json({
      success: true,
      mensaje: 'Producto creado exitosamente',
      producto: nuevoProducto
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Actualizar producto (Admin)
exports.actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizaciones = req.body;
    
    const producto = await Product.findByIdAndUpdate(
      id,
      { ...actualizaciones, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!producto) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }
    
    res.json({
      success: true,
      mensaje: 'Producto actualizado exitosamente',
      producto
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Eliminar producto (Admin - soft delete)
exports.eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    
    const producto = await Product.findByIdAndUpdate(
      id,
      { activo: false, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!producto) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }
    
    res.json({
      success: true,
      mensaje: 'Producto eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener categorías disponibles
exports.obtenerCategorias = async (req, res) => {
  try {
    const categorias = await Product.distinct('categoria', { activo: true });
    res.json({ success: true, categorias });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
