const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generar JWT
const generarToken = (usuarioId) => {
  return jwt.sign(
    { id: usuarioId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Registro de usuario
exports.registrar = async (req, res) => {
  try {
    const { nombre, email, password, telefono } = req.body;
    
    if (!nombre || !email || !password) {
      return res.status(400).json({ success: false, error: 'Faltan campos requeridos' });
    }
    
    // Verificar si el usuario ya existe
    const usuarioExistente = await User.findOne({ email });
    if (usuarioExistente) {
      return res.status(400).json({ success: false, error: 'El email ya está registrado' });
    }
    
    // Crear nuevo usuario
    const nuevoUsuario = new User({
      nombre,
      email,
      password,
      telefono
    });
    
    await nuevoUsuario.save();
    
    const token = generarToken(nuevoUsuario._id);
    
    res.status(201).json({
      success: true,
      mensaje: 'Usuario registrado exitosamente',
      token,
      usuario: {
        id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
        rol: nuevoUsuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email y contraseña requeridos' });
    }
    
    // Buscar usuario
    const usuario = await User.findOne({ email });
    
    if (!usuario) {
      return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
    }
    
    // Verificar contraseña
    const coincide = await usuario.compararPassword(password);
    
    if (!coincide) {
      return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
    }
    
    // Verificar si está activo
    if (!usuario.activo) {
      return res.status(401).json({ success: false, error: 'Usuario desactivado' });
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
        rol: usuario.rol,
        telefono: usuario.telefono
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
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
