require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Importar configuraciones
const connectDB = require('./config/database');
const { initMercadoPago } = require('./config/mercadopago');

// Importar rutas
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const paymentRoutes = require('./routes/payments');
const authRoutes = require('./routes/auth');

// Importar middleware
const { errorHandler } = require('./middleware/auth');

// Inicializar Express
const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar a la BD
connectDB();
initMercadoPago();

// Rutas de la API
app.use('/api/productos', productRoutes);
app.use('/api/pedidos', orderRoutes);
app.use('/api/pagos', paymentRoutes);
app.use('/api/auth', authRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ success: true, mensaje: 'Backend de Licorería funcionando correctamente ✅' });
});

// Manejo de errores
app.use(errorHandler);

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor iniciado en puerto ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`📡 CORS habilitado desde: ${process.env.FRONTEND_URL}`);
  console.log(`\n✅ Endpoints disponibles:`);
  console.log(`   GET    /api/productos/todos`);
  console.log(`   GET    /api/productos/categorias`);
  console.log(`   POST   /api/auth/registrar`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   POST   /api/pedidos`);
  console.log(`   POST   /api/pagos/crear`);
  console.log(`   GET    /api/health\n`);
});

// Manejo de promesas rechazadas no capturadas
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promise rejection no manejada:', reason);
});
