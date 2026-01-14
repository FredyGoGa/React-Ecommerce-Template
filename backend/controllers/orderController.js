const Order = require('../models/Order');
const Product = require('../models/Product');

// Crear pedido
exports.crearPedido = async (req, res) => {
  try {
    const { usuarioId, productos, direccionEnvio } = req.body;
    
    if (!usuarioId || !productos || productos.length === 0) {
      return res.status(400).json({ success: false, error: 'Datos incompletos' });
    }
    
    // Calcular total y verificar stock
    let total = 0;
    const productosConfirmados = [];
    
    for (const item of productos) {
      const producto = await Product.findById(item.productoId);
      
      if (!producto) {
        return res.status(404).json({ success: false, error: `Producto ${item.productoId} no encontrado` });
      }
      
      if (producto.stock < item.cantidad) {
        return res.status(400).json({ 
          success: false, 
          error: `Stock insuficiente para ${producto.nombre}` 
        });
      }
      
      total += producto.precio * item.cantidad;
      productosConfirmados.push({
        productoId: producto._id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: item.cantidad
      });
      
      // Restar del stock
      producto.stock -= item.cantidad;
      await producto.save();
    }
    
    const nuevoPedido = new Order({
      usuarioId,
      productos: productosConfirmados,
      total,
      direccionEnvio,
      estado: 'pendiente'
    });
    
    await nuevoPedido.save();
    
    res.status(201).json({
      success: true,
      mensaje: 'Pedido creado exitosamente',
      pedido: nuevoPedido
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener pedido por ID
exports.obtenerPedidoPorId = async (req, res) => {
  try {
    const pedido = await Order.findById(req.params.id)
      .populate('usuarioId', 'nombre email telefono')
      .populate('productos.productoId');
    
    if (!pedido) {
      return res.status(404).json({ success: false, error: 'Pedido no encontrado' });
    }
    
    res.json({ success: true, pedido });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener pedidos del usuario
exports.obtenerPedidosUsuario = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    const pedidos = await Order.find({ usuarioId })
      .populate('usuarioId', 'nombre email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      total: pedidos.length,
      pedidos
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener todos los pedidos (Admin)
exports.obtenerTodosPedidos = async (req, res) => {
  try {
    const { estado } = req.query;
    let filtro = {};
    
    if (estado) {
      filtro.estado = estado;
    }
    
    const pedidos = await Order.find(filtro)
      .populate('usuarioId', 'nombre email telefono')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      total: pedidos.length,
      pedidos
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Actualizar estado pedido
exports.actualizarEstadoPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, numeroSeguimiento, notasAdmin } = req.body;
    
    if (!['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'].includes(estado)) {
      return res.status(400).json({ success: false, error: 'Estado inválido' });
    }
    
    const pedido = await Order.findByIdAndUpdate(
      id,
      { 
        estado, 
        numeroSeguimiento: numeroSeguimiento || undefined,
        notasAdmin: notasAdmin || undefined,
        updatedAt: Date.now()
      },
      { new: true }
    );
    
    if (!pedido) {
      return res.status(404).json({ success: false, error: 'Pedido no encontrado' });
    }
    
    res.json({
      success: true,
      mensaje: 'Pedido actualizado exitosamente',
      pedido
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Cancelar pedido
exports.cancelarPedido = async (req, res) => {
  try {
    const { id } = req.params;
    
    const pedido = await Order.findById(id);
    
    if (!pedido) {
      return res.status(404).json({ success: false, error: 'Pedido no encontrado' });
    }
    
    if (pedido.estado === 'entregado') {
      return res.status(400).json({ success: false, error: 'No se puede cancelar un pedido entregado' });
    }
    
    // Restaurar stock de los productos
    for (const item of pedido.productos) {
      const producto = await Product.findById(item.productoId);
      if (producto) {
        producto.stock += item.cantidad;
        await producto.save();
      }
    }
    
    pedido.estado = 'cancelado';
    pedido.updatedAt = Date.now();
    await pedido.save();
    
    res.json({
      success: true,
      mensaje: 'Pedido cancelado exitosamente',
      pedido
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
