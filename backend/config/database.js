const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/licoreria';
    
    // Si USE_MOCK_DB está activo, solo conectar a una BD en memoria
    if (process.env.USE_MOCK_DB === 'true') {
      console.log('⚠️  Modo MOCK DB activado (sin MongoDB real)');
      // Mongoose en memoria solo con mongomemoryserver sería ideal
      // Por ahora, solo logueamos
      return;
    }
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB conectado exitosamente');
  } catch (error) {
    console.error('❌ Error conectando MongoDB:', error.message);
    if (process.env.USE_MOCK_DB !== 'true') {
      console.log('💡 Tip: Establece USE_MOCK_DB=true en .env para modo prueba sin BD');
      process.exit(1);
    }
  }
};

module.exports = connectDB;

