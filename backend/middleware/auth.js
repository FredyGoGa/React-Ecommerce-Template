const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verificar JWT
exports.verificarToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ success: false, error: 'Token no proporcionado' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    
    // Obtener datos del usuario
    const usuario = await User.findById(decoded.id);
    if (!usuario) {
      return res.status(401).json({ success: false, error: 'Usuario no encontrado' });
    }
    
    req.usuario = usuario;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, error: 'Token expirado' });
    }
    res.status(401).json({ success: false, error: 'Token inválido' });
  }
};

// Verificar si es Admin
exports.esAdmin = (req, res, next) => {
  if (req.usuario.rol !== 'admin') {
    return res.status(403).json({ success: false, error: 'Acceso denegado. Se requieren permisos de admin' });
  }
  next();
};

// Manejo de errores global
exports.errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Error interno del servidor'
  });
};
