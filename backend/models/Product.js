const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    default: ''
  },
  categoria: {
    type: String,
    enum: ['Cervezas', 'Vinos', 'Destilados', 'Espirituosas', 'Licores', 'Mixers', 'Refrescos'],
    required: true
  },
  precio: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  imagen: {
    type: String,
    default: ''
  },
  gradoAlcohol: {
    type: Number,
    default: 0
  },
  volumen: {
    type: String,
    default: '750ml'
  },
  marca: {
    type: String,
    default: ''
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: [{
    usuario: String,
    comentario: String,
    rating: Number,
    fecha: {
      type: Date,
      default: Date.now
    }
  }],
  activo: {
    type: Boolean,
    default: true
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

module.exports = mongoose.model('Product', productSchema);
