const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  productos: [{
    productoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    nombre: String,
    precio: Number,
    cantidad: {
      type: Number,
      required: true,
      min: 1
    }
  }],
  total: {
    type: Number,
    required: true,
    min: 0
  },
  estado: {
    type: String,
    enum: ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'],
    default: 'pendiente'
  },
  direccionEnvio: {
    calle: String,
    numero: String,
    ciudad: String,
    provincia: String,
    codigoPostal: String,
    pais: {
      type: String,
      default: 'Argentina'
    }
  },
  metodoPago: {
    type: String,
    enum: ['mercadopago', 'otro'],
    default: 'mercadopago'
  },
  mercadopagoId: {
    type: String,
    default: null
  },
  numeroSeguimiento: {
    type: String,
    default: null
  },
  notasAdmin: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', orderSchema);
