// API Service - Conecta con el backend Express
const API_BASE_URL = "http://localhost:5000/api";

// Función helper para requests
const request = async (endpoint, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Agregar token JWT si existe
  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(`❌ API Error [${response.status}]:`, data);
      throw new Error(data.error || data.mensaje || "Error en la solicitud");
    }

    return data;
  } catch (err) {
    console.error(`❌ Fetch error en ${endpoint}:`, err);
    throw err;
  }
};

// ==================== PRODUCTOS ====================
export const productosAPI = {
  // Obtener todos los productos
  obtenerTodos: () => request("/productos/todos"),

  // Obtener productos por categoría
  obtenerPorCategoria: (categoria) =>
    request(`/productos/categorias/${categoria}`),

  // Obtener un producto específico
  obtenerPorId: (id) => request(`/productos/${id}`),

  // Crear producto (SOLO ADMIN)
  crear: (producto) =>
    request("/productos", {
      method: "POST",
      body: JSON.stringify(producto),
    }),

  // Actualizar producto (SOLO ADMIN)
  actualizar: (id, producto) =>
    request(`/productos/${id}`, {
      method: "PUT",
      body: JSON.stringify(producto),
    }),

  // Eliminar producto (SOLO ADMIN)
  eliminar: (id) =>
    request(`/productos/${id}`, {
      method: "DELETE",
    }),
};

// ==================== AUTENTICACIÓN ====================
export const authAPI = {
  // Registrar usuario
  registrar: (datos) =>
    request("/auth/registrar", {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  // Login
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  // Obtener datos del usuario autenticado
  obtenerUsuario: () => request("/auth/usuario"),

  // Cambiar contraseña
  cambiarPassword: (passwordActual, passwordNueva) =>
    request("/auth/cambiar-password", {
      method: "PUT",
      body: JSON.stringify({ passwordActual, passwordNueva }),
    }),
};

// ==================== PEDIDOS ====================
export const pedidosAPI = {
  // Crear pedido
  crear: (pedido) =>
    request("/pedidos", {
      method: "POST",
      body: JSON.stringify(pedido),
    }),

  // Obtener pedidos del usuario
  obtenerMios: () => request("/pedidos/mis-pedidos"),

  // Alias para obtenerMios
  obtenerMisPedidos: () => request("/pedidos/mis-pedidos"),

  // Obtener pedido específico
  obtenerPorId: (id) => request(`/pedidos/${id}`),

  // Actualizar estado (SOLO ADMIN)
  actualizarEstado: (id, estado) =>
    request(`/pedidos/${id}/estado`, {
      method: "PUT",
      body: JSON.stringify({ estado }),
    }),

  // Cancelar pedido
  cancelar: (id) =>
    request(`/pedidos/${id}/cancelar`, {
      method: "PUT",
    }),
};

// ==================== PAGOS ====================
export const pagosAPI = {
  // Crear preferencia de pago (Mercado Pago)
  crearPreferencia: (datos) =>
    request("/pagos/crear-preferencia", {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  // Crear pago
  crear: (pago) =>
    request("/pagos/crear", {
      method: "POST",
      body: JSON.stringify(pago),
    }),

  // Obtener estado del pago
  obtenerEstado: (id) => request(`/pagos/estado/${id}`),

  // Webhook de Mercado Pago
  webhook: (datos) =>
    request("/pagos/webhook", {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  // Test webhook (SOLO DESARROLLO)
  testWebhook: (pedidoId) =>
    request("/pagos/test-webhook", {
      method: "POST",
      body: JSON.stringify({ pedidoId }),
    }),
};

export default {
  productosAPI,
  authAPI,
  pedidosAPI,
  pagosAPI,
};
