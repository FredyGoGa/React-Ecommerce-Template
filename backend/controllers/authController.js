const User = require('../models/User');
const jwt = require('jsonwebtoken');
const mockData = require('../mockData');
const bcrypt = require('bcryptjs');

// Helper para determinar si usar mock
const useMock = () => process.env.USE_MOCK_DB === 'true';

// Generar JWT
const generarToken = (usuarioId) => {
  return jwt.sign(
    { id: usuarioId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email y contraseña requeridos' });
    }

    let usuario;

    if (useMock()) {
      // Modo MOCK
      console.log(`🔍 MOCK LOGIN: Buscando usuario ${email}`);
      usuario = mockData.usuarios.find(u => u.email === email);

      if (!usuario) {
        return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
      }

      // En modo mock, cualquier password funciona excepto para admin que es "admin123456"
      if (email === 'admin@licoreria.com' && password !== 'admin123456') {
        return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
      }

      console.log(`✅ MOCK LOGIN: Éxito para ${email}`);
    } else {
      // BD real
      usuario = await User.findOne({ email });

      if (!usuario) {
        return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
      }

      const coincide = await usuario.compararPassword(password);

      if (!coincide) {
        return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
      }

      if (!usuario.activo) {
        return res.status(401).json({ success: false, error: 'Usuario desactivado' });
      }
    }

    const token = generarToken(usuario._id);

    res.json({
      success: true,
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol || 'usuario'
      }
    });
  } catch (error) {
    console.error('❌ Error login:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
};

// Obtener datos del usuario
exports.obtenerUsuario = async (req, res) => {
  try {
    const usuario = await User.findById(req.user.id).select('-password');
    
    if (!usuario) {
      return res.status(404).json({ success: false, error: 'Usuario no encontrado' });
    }
    
    res.json({
      success: true,
      usuario
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Actualizar perfil
exports.actualizarPerfil = async (req, res) => {
  try {
    const { nombre, telefono, direccion } = req.body;
    
    const usuario = await User.findByIdAndUpdate(
      req.user.id,
      {
        nombre,
        telefono,
        direccion,
        updatedAt: Date.now()
      },
      { new: true }
    ).select('-password');
    
    res.json({
      success: true,
      mensaje: 'Perfil actualizado exitosamente',
      usuario
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Cambiar contraseña
exports.cambiarPassword = async (req, res) => {
  try {
    const { passwordActual, passwordNueva } = req.body;
    
    const usuario = await User.findById(req.user.id);
    
    // Verificar contraseña actual
    const coincide = await usuario.compararPassword(passwordActual);
    
    if (!coincide) {
      return res.status(401).json({ success: false, error: 'Contraseña actual incorrecta' });
    }
    
    usuario.password = passwordNueva;
    await usuario.save();
    
    res.json({
      success: true,
      mensaje: 'Contraseña actualizada exitosamente'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Obtener todos los usuarios (Admin)
exports.obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await User.find({ rol: 'usuario' })
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      total: usuarios.length,
      usuarios
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Desactivar usuario (Admin)
exports.desactivarUsuario = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    
    const usuario = await User.findByIdAndUpdate(
      usuarioId,
      { activo: false, updatedAt: Date.now() },
      { new: true }
    ).select('-password');
    
    res.json({
      success: true,
      mensaje: 'Usuario desactivado',
      usuario
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
