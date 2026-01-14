const Payment = require('../models/Payment');
const Order = require('../models/Order');
const { mercadopago } = require('../config/mercadopago');

// Crear preferencia de pago MercadoPago
exports.crearPago = async (req, res) => {
  try {
    const { orderId, usuarioId, email } = req.body;
    
    const orden = await Order.findById(orderId).populate('productos.productoId');
    
    if (!orden) {
      return res.status(404).json({ success: false, error: 'Pedido no encontrado' });
    }
    
    // Crear preferencia para MercadoPago
    const preference = {
      items: orden.productos.map(item => ({
        title: item.nombre,
        unit_price: item.precio,
        quantity: item.cantidad,
        currency_id: "ARS"
      })),
      payer: {
        email: email || 'usuario@example.com'
      },
      external_reference: orderId.toString(),
      notification_url: `${process.env.BACKEND_URL}/api/payments/webhook`,
      auto_return: "approved",
      back_urls: {
        success: `${process.env.FRONTEND_URL}/checkout/success?orden=${orderId}`,
        failure: `${process.env.FRONTEND_URL}/checkout/failure?orden=${orderId}`,
        pending: `${process.env.FRONTEND_URL}/checkout/pending?orden=${orderId}`
      },
      purpose: "wallet_purchase"
    };
    
    const response = await mercadopago.preferences.create(preference);
    
    // Guardar información del pago
    const nuevoPago = new Payment({
      orderId,
      usuarioId,
      monto: orden.total,
      mercadopagoId: response.body.id,
      linkPago: response.body.init_point,
      estado: 'pendiente'
    });
    
    await nuevoPago.save();
    
    res.json({
      success: true,
      mensaje: 'Preferencia de pago creada',
      paymentId: response.body.id,
      url: response.body.init_point,
      qrCode: response.body.qr_code
    });
  } catch (error) {
    console.error('Error en crearPago:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Webhook para confirmar pagos
exports.webhookPago = async (req, res) => {
  try {
    const { type, data } = req.query;
    
    // MercadoPago envía notificaciones con type="payment"
    if (type === "payment") {
      const paymentData = await mercadopago.payment.findById(data.id);
      const payment = paymentData.body;
      
      const dbPayment = await Payment.findOne({ mercadopagoId: payment.id });
      
      if (!dbPayment) {
        return res.status(404).json({ success: false, error: 'Pago no encontrado' });
      }
      
      // Actualizar estado del pago según MercadoPago
      dbPayment.mercadopagoStatus = payment.status;
      
      if (payment.status === "approved") {
        dbPayment.estado = 'aprobado';
        
        // Actualizar la orden
        const orden = await Order.findById(dbPayment.orderId);
        if (orden) {
          orden.estado = 'pagado';
          orden.mercadopagoId = payment.id;
          await orden.save();
        }
      } else if (payment.status === "rejected") {
        dbPayment.estado = 'rechazado';
        dbPayment.detalleRechazo = payment.status_detail;
      } else if (payment.status === "pending") {
        dbPayment.estado = 'pendiente';
      } else if (payment.status === "cancelled") {
        dbPayment.estado = 'cancelado';
      }
      
      await dbPayment.save();
    }
    
    res.sendStatus(200);
  } catch (error) {
    console.error('Error en webhook:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener estado del pago
exports.obtenerEstadoPago = async (req, res) => {
  try {
    const { paymentId } = req.params;
    
    const pago = await Payment.findById(paymentId)
      .populate('orderId')
      .populate('usuarioId', 'nombre email');
    
    if (!pago) {
      return res.status(404).json({ success: false, error: 'Pago no encontrado' });
    }
    
    res.json({
      success: true,
      pago
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener pagos de un usuario (Admin)
exports.obtenerPagosPorUsuario = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    
    const pagos = await Payment.find({ usuarioId })
      .populate('orderId')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      total: pagos.length,
      pagos
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener todos los pagos (Admin)
exports.obtenerTodosPagos = async (req, res) => {
  try {
    const { estado } = req.query;
    let filtro = {};
    
    if (estado) {
      filtro.estado = estado;
    }
    
    const pagos = await Payment.find(filtro)
      .populate('orderId')
      .populate('usuarioId', 'nombre email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      total: pagos.length,
      pagos
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
