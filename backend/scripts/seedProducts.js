require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const Product = require('./models/Product');
const User = require('./models/User');
const productos = require('./data/productos');

const seedDB = async () => {
  try {
    // Conectar a BD
    await connectDB();
    
    console.log('🌱 Iniciando seed de base de datos...\n');
    
    // Limpiar productos existentes
    await Product.deleteMany({});
    console.log('🗑️  Productos anteriores eliminados');
    
    // Insertar productos
    const productosInsertados = await Product.insertMany(productos);
    console.log(`✅ ${productosInsertados.length} productos insertados`);
    
    // Crear usuario admin si no existe
    const adminExistente = await User.findOne({ email: 'admin@licoreria.com' });
    
    if (!adminExistente) {
      const admin = new User({
        nombre: 'Administrador',
        email: 'admin@licoreria.com',
        password: 'admin123456',
        telefono: '1234567890',
        rol: 'admin',
        direccion: {
          calle: 'Calle Principal',
          numero: '123',
          ciudad: 'Buenos Aires',
          provincia: 'Buenos Aires',
          codigoPostal: '1425',
          pais: 'Argentina'
        }
      });
      
      await admin.save();
      console.log('✅ Usuario admin creado');
      console.log('   Email: admin@licoreria.com');
      console.log('   Password: admin123456\n');
    } else {
      console.log('⚠️  Usuario admin ya existe\n');
    }
    
    // Mostrar resumen
    console.log('📊 Resumen de la BD:');
    console.log(`   - Productos: ${await Product.countDocuments()}`);
    console.log(`   - Usuarios: ${await User.countDocuments()}`);
    
    console.log('\n✅ Seed completado exitosamente');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error);
    process.exit(1);
  }
};

seedDB();
