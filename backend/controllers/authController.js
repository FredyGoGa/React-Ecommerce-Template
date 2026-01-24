// Auth Controller - Versión SIMPLIFICADA para modo MOCK
const jwt = require('jsonwebtoken');
const mockData = require('../mockData');

// Generar JWT
const generarToken = (usuarioId) => {
  return jwt.sign(
    { id: usuarioId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ==================== LOGIN ====================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email y contraseña requeridos' });
    }

    console.log(`🔍 LOGIN: Intentando login con ${email}`);

    const usuario = mockData.usuarios.find(u => u.email === email);

    if (!usuario) {
      console.log(`❌ Usuario no encontrado: ${email}`);
      return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
    }

    // Validar password para admin
    if (email === 'admin@licoreria.com' && password !== 'admin123456') {
      console.log(`❌ Contraseña incorrecta para admin`);
      return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
    }

    const token = generarToken(usuario._id);

    console.log(`✅ LOGIN exitoso: ${email} (${usuario.rol})`);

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
    console.error('❌ Error login:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== REGISTRAR ====================
exports.registrar = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    
    if (!nombre || !email || !password) {
      return res.status(400).json({ success: false, error: 'Faltan campos requeridos' });
    }

    const usuarioExistente = mockData.usuarios.find(u => u.email === email);
    if (usuarioExistente) {
      return res.status(400).json({ success: false, error: 'El email ya está registrado' });
    }

    const nuevoUsuario = {
      _id: `user-${Date.now()}`,
      nombre,
      email,
      password,
      rol: 'usuario',
      activo: true
    };

    mockData.usuarios.push(nuevoUsuario);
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
    console.error('❌ Error registrar:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== OBTENER USUARIO ====================
exports.obtenerUsuario = async (req, res) => {
  try {
    const usuarioId = req.usuario?._id;
    const usuario = mockData.usuarios.find(u => u._id === usuarioId);

    if (!usuario) {
      return res.status(404).json({ success: false, error: 'Usuario no encontrado' });
    }

    res.json({
      success: true,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== ACTUALIZAR PERFIL ====================
exports.actualizarPerfil = async (req, res) => {
  try {
    const { nombre } = req.body;
    const usuarioId = req.usuario?._id;
    
    const usuario = mockData.usuarios.find(u => u._id === usuarioId);
    if (usuario) {
      usuario.nombre = nombre || usuario.nombre;
    }

    res.json({
      success: true,
      mensaje: 'Perfil actualizado exitosamente',
      usuario
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== CAMBIAR PASSWORD ====================
exports.cambiarPassword = async (req, res) => {
  try {
    res.json({
      success: true,
      mensaje: 'Contraseña actualizada exitosamente'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== OBTENER USUARIOS (ADMIN) ====================
exports.obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = mockData.usuarios.filter(u => u.rol === 'usuario');
    res.json({
      success: true,
      total: usuarios.length,
      usuarios
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ==================== DESACTIVAR USUARIO (ADMIN) ====================
exports.desactivarUsuario = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    const usuario = mockData.usuarios.find(u => u._id === usuarioId);

    if (usuario) {
      usuario.activo = false;
    }

    res.json({
      success: true,
      mensaje: 'Usuario desactivado',
      usuario
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
