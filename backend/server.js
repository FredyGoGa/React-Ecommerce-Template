require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Importar configuraciones (opcional en modo mock)
const initMercadoPago = require('./config/mercadopago').initMercadoPago;
let connectDB;
try {
  connectDB = require('./config/database');
} catch (e) {
  console.warn('⚠️  Base de datos no disponible');
}

// Importar rutas
let productRoutes, orderRoutes, paymentRoutes, authRoutes;

try {
  productRoutes = require('./routes/products');
  console.log('✅ Rutas de productos cargadas');
} catch (e) {
  console.error('❌ Error cargando rutas de productos:', e.message);
}

try {
  orderRoutes = require('./routes/orders');
  console.log('✅ Rutas de órdenes cargadas');
} catch (e) {
  console.error('❌ Error cargando rutas de órdenes:', e.message);
}

try {
  paymentRoutes = require('./routes/payments');
  console.log('✅ Rutas de pagos cargadas');
} catch (e) {
  console.error('❌ Error cargando rutas de pagos:', e.message);
}

try {
  authRoutes = require('./routes/auth');
  console.log('✅ Rutas de autenticación cargadas');
} catch (e) {
  console.error('❌ Error cargando rutas de autenticación:', e.message);
}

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

// Conectar a la BD (si no estamos en modo mock)
if (process.env.USE_MOCK_DB !== 'true' && connectDB) {
  connectDB();
}

try {
  initMercadoPago();
} catch (e) {
  console.warn('⚠️  MercadoPago no disponible');
}

// Rutas de la API (registrar las que están disponibles)
if (productRoutes) {
  app.use('/api/productos', productRoutes);
  console.log('📍 Rutas /api/productos registradas');
}
if (orderRoutes) {
  app.use('/api/pedidos', orderRoutes);
  console.log('📍 Rutas /api/pedidos registradas');
}
if (paymentRoutes) {
  app.use('/api/pagos', paymentRoutes);
  console.log('📍 Rutas /api/pagos registradas');
}
if (authRoutes) {
  app.use('/api/auth', authRoutes);
  console.log('📍 Rutas /api/auth registradas');
}

// Ruta de prueba
app.get('/api/health', (req, res) => {
  const status = process.env.USE_MOCK_DB === 'true' 
    ? '✅ (Modo MOCK - sin BD)' 
    : '✅ (Con BD)';
  res.json({ 
    success: true, 
    mensaje: `Backend de Licorería funcionando ${status}`,
    mode: process.env.USE_MOCK_DB === 'true' ? 'MOCK' : 'PRODUCCIÓN'
  });
});

// Rutas de información
app.get('/api/info', (req, res) => {
  res.json({
    success: true,
    app: 'Licorería E-commerce Backend',
    version: '1.0.0',
    environment: process.env.NODE_ENV,
    mockMode: process.env.USE_MOCK_DB === 'true',
    frontend: process.env.FRONTEND_URL,
    endpoints: {
      productos: '/api/productos/todos',
      auth: '/api/auth/login',
      pedidos: '/api/pedidos',
      pagos: '/api/pagos/crear'
    }
  });
});

// Ruta 404 - Debe estar ANTES del errorHandler
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

app.all('/', (req, res) => {
  res.json({
    success: true,
    mensaje: 'Backend de Licorería funcionando',
    version: '1.0.0',
    docs: 'http://localhost:5000/api/info',
    health: 'http://localhost:5000/api/health'
  });
});

app.all('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.path,
    method: req.method,
    message: 'Use /api/info para ver los endpoints disponibles'
  });
});

// Manejo de errores
app.use(errorHandler);

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor iniciado en puerto ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`📡 CORS habilitado desde: ${process.env.FRONTEND_URL}`);
  console.log(`🔧 Modo: ${process.env.USE_MOCK_DB === 'true' ? 'MOCK (sin BD)' : 'NORMAL (con MongoDB)'}`);
  console.log(`\n✅ Endpoints disponibles:`);
  console.log(`   GET    /api/health`);
  console.log(`   GET    /api/info`);
  if (productRoutes) {
    console.log(`   GET    /api/productos/todos`);
    console.log(`   POST   /api/auth/login`);
    console.log(`   POST   /api/pedidos`);
    console.log(`   POST   /api/pagos/crear`);
  }
  console.log(`\n`);
});

// Manejo de promesas rechazadas no capturadas
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promise rejection no manejada:', reason);
});

