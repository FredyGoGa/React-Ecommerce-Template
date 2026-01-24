// Payment Controller - Integración Mercado Pago v2
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const Product = require('../models/Product');
const mockData = require('../mockData');
const mercadopago = require('mercadopago');

const useMock = () => process.env.USE_MOCK_DB === 'true';

// Configurar Mercado Pago
mercadopago.configurations.setAccessToken(process.env.MERCADOPAGO_ACCESS_TOKEN);

// ==================== CREAR PREFERENCIA (Link de pago) ====================
exports.crearPreferencia = async (req, res) => {
  try {
    const { pedidoId, usuarioId, productos, total, direccionEnvio } = req.body;

    if (!pedidoId || !productos || !total) {
      return res.status(400).json({ 
        success: false, 
        error: 'Datos incompletos para crear preferencia de pago' 
      });
    }

    console.log(`💳 Creando preferencia de pago para pedido: ${pedidoId}`);

    // Construcción de items para Mercado Pago
    const items = productos.map((prod, idx) => ({
      id: prod.productoId || `prod_${idx}`,
      title: prod.nombre || `Producto ${idx + 1}`,
      unit_price: prod.precio,
      quantity: prod.cantidad || 1,
      picture_url: prod.imagen || 'https://via.placeholder.com/300'
    }));

    // Crear preferencia
    const preference = {
      items: items,
      payer: {
        email: req.user?.email || 'cliente@licoreria.com',
        name: req.user?.nombre || 'Cliente',
        phone: {
          area_code: '54',
          number: '1234567890'
        },
        address: {
          street_name: direccionEnvio || 'Dirección a confirmar',
          street_number: 0
        }
      },
      back_urls: {
        success: `${process.env.FRONTEND_URL}/checkout-success?pedidoId=${pedidoId}`,
        failure: `${process.env.FRONTEND_URL}/checkout-error?pedidoId=${pedidoId}`,
        pending: `${process.env.FRONTEND_URL}/checkout-pending?pedidoId=${pedidoId}`
      },
      auto_return: 'approved',
      notification_url: `${process.env.BACKEND_URL}/api/pagos/webhook`,
      external_reference: pedidoId,
      statement_descriptor: 'LICORERIA',
      expires: false
    };

    if (process.env.NODE_ENV === 'production') {
      // En PRODUCCIÓN: usar API real de Mercado Pago
      console.log('🌐 PRODUCCIÓN: Enviando preferencia a Mercado Pago...');
      
      const response = await mercadopago.preferences.create(preference);
      
      console.log(`✅ Preferencia creada: ${response.body.id}`);
      
      return res.json({
        success: true,
        preferenceId: response.body.id,
        initPoint: response.body.init_point,
        sandboxInitPoint: response.body.sandbox_init_point,
        mensaje: 'Preferencia creada. Redirige a: ' + response.body.init_point
      });
    } else {
      // En DESARROLLO: simular respuesta
      console.log('🧪 SANDBOX: Simulando preferencia de Mercado Pago...');
      
      const mockPreferenceId = `pref_test_${Date.now()}`;
      
      console.log(`✅ Preferencia simulada: ${mockPreferenceId}`);
      
      return res.json({
        success: true,
        preferenceId: mockPreferenceId,
        initPoint: `${process.env.FRONTEND_URL}/checkout-success?pedidoId=${pedidoId}&test=true`,
        sandboxInitPoint: `${process.env.FRONTEND_URL}/checkout-success?pedidoId=${pedidoId}&test=true`,
        isSandbox: true,
        mensaje: 'SANDBOX: Click para simular pago exitoso'
      });
    }
  } catch (error) {
    console.error('❌ Error creando preferencia:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Error al crear preferencia de pago' 
    });
  }
};

// ==================== WEBHOOK - Recibir notificación de pago ====================
exports.webhook = async (req, res) => {
  try {
    console.log('🔔 WEBHOOK: Notificación recibida');

    const type = req.query.type || req.body.type;
    const dataId = req.query.data?.id || req.body.data?.id;
    const externalReference = req.query.data?.external_reference || req.body.external_reference;

    if (type !== 'payment') {
      console.log('⏭️  Ignorando notificación que no es de pago:', type);
      return res.sendStatus(200);
    }

    console.log(`📦 Procesando pago. ID: ${dataId}, Referencia: ${externalReference}`);

    let paymentData;
    
    if (process.env.NODE_ENV === 'production') {
      const paymentInfo = await mercadopago.payment.findById(dataId);
      paymentData = paymentInfo.body;
    } else {
      // En sandbox, simular
      paymentData = {
        id: dataId,
        status: 'approved',
        external_reference: externalReference,
        transaction_amount: 1000
      };
    }

    if (useMock()) {
      // MOCK: actualizar mockData
      const pedido = mockData.pedidos.find(p => p._id === externalReference);
      
      if (pedido) {
        if (paymentData.status === 'approved') {
          console.log(`✅ MOCK: Pago aprobado para ${externalReference}`);
          pedido.estado = 'pagado';
          pedido.metodoPago = 'mercadopago';
          
          // Guardar pago
          mockData.pagos.push({
            _id: `pago_${Date.now()}`,
            pedidoId: externalReference,
            monto: pedido.total,
            estado: 'aprobado',
            metodoPago: 'mercadopago',
            fechaCreacion: new Date().toISOString()
          });
          
          // Reducir stock
          for (const item of pedido.productos) {
            const prod = mockData.productos.find(p => p._id === item.productoId);
            if (prod) {
              prod.stock -= item.cantidad;
              console.log(`📉 Stock: ${prod.nombre} → ${prod.stock}`);
            }
          }
        } else if (paymentData.status === 'pending') {
          pedido.estado = 'pendiente_pago';
        } else {
          pedido.estado = 'pago_rechazado';
        }
      }
    } else {
      // BD Real
      const order = await Order.findById(externalReference);
      
      if (order) {
        if (paymentData.status === 'approved') {
          order.estado = 'pagado';
          order.metodoPago = 'mercadopago';
          
          // Reducir stock
          for (const item of order.productos) {
            await Product.findByIdAndUpdate(
              item.productoId,
              { $inc: { stock: -item.cantidad } }
            );
          }
          
          console.log(`✅ Orden pagada: ${externalReference}`);
        } else if (paymentData.status === 'pending') {
          order.estado = 'pendiente_pago';
        } else {
          order.estado = 'pago_rechazado';
        }
        
        await order.save();
        
        // Guardar pago
        await Payment.create({
          pedidoId: externalReference,
          monto: paymentData.transaction_amount,
          estado: paymentData.status,
          idMercadoPago: paymentData.id
        });
      }
    }

    res.sendStatus(200);
  } catch (error) {
    console.error('❌ Error webhook:', error);
    res.sendStatus(200);
  }
};

// ==================== TEST - Simular pago (SOLO DESARROLLO) ====================
exports.testWebhook = async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      return res.status(403).json({ error: 'No permitido en producción' });
    }

    const { pedidoId } = req.body;

    if (!pedidoId) {
      return res.status(400).json({ error: 'pedidoId requerido' });
    }

    console.log(`🧪 TEST: Simulando pago para ${pedidoId}`);

    // Simular webhook
    const mockReq = {
      query: {
        type: 'payment',
        data: {
          id: `test_${Date.now()}`,
          external_reference: pedidoId
        }
      },
      body: {}
    };

    const mockRes = {
      sendStatus: (code) => {
        console.log(`✅ Respondido con: ${code}`);
      }
    };

    await exports.webhook(mockReq, mockRes);

    res.json({
      success: true,
      mensaje: 'Pago simulado exitosamente',
      pedidoId
    });
  } catch (error) {
    console.error('❌ Error test:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== OBTENER ESTADO DEL PAGO ====================
exports.obtenerEstadoPago = async (req, res) => {
  try {
    const { pedidoId } = req.params;

    if (useMock()) {
      const pago = mockData.pagos.find(p => p.pedidoId === pedidoId);
      const pedido = mockData.pedidos.find(p => p._id === pedidoId);
      
      res.json({
        success: true,
        estado: pedido?.estado || 'no encontrado',
        pago: pago || { estado: 'sin pago' }
      });
    } else {
      const payment = await Payment.findOne({ pedidoId });
      
      if (!payment) {
        return res.status(404).json({ success: false, error: 'Pago no encontrado' });
      }
      
      res.json({ success: true, pago: payment });
    }
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
