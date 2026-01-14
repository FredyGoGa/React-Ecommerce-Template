// Ejemplo de integración del backend con React Frontend
// Guardar como: src/services/apiService.js

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`
    };
  }

  // ============ AUTENTICACIÓN ============
  async registrar(nombre, email, password, telefono) {
    try {
      const response = await fetch(`${API_BASE}/api/auth/registrar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password, telefono })
      });
      const data = await response.json();
      if (data.success) {
        this.setToken(data.token);
      }
      return data;
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.success) {
        this.setToken(data.token);
      }
      return data;
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async obtenerUsuario() {
    try {
      const response = await fetch(`${API_BASE}/api/auth/me`, {
        headers: this.getAuthHeaders()
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ============ PRODUCTOS ============
  async obtenerProductos(categoria = null, ordenar = null) {
    try {
      let url = `${API_BASE}/api/productos/todos`;
      const params = new URLSearchParams();
      if (categoria) params.append('categoria', categoria);
      if (ordenar) params.append('ordenar', ordenar);
      if (params.toString()) url += '?' + params.toString();

      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async obtenerProductoPorId(id) {
    try {
      const response = await fetch(`${API_BASE}/api/productos/${id}`);
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async obtenerCategorias() {
    try {
      const response = await fetch(`${API_BASE}/api/productos/categorias`);
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ============ PEDIDOS ============
  async crearPedido(usuarioId, productos, direccionEnvio) {
    try {
      const response = await fetch(`${API_BASE}/api/pedidos`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ usuarioId, productos, direccionEnvio })
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async obtenerPedidos(usuarioId) {
    try {
      const response = await fetch(`${API_BASE}/api/pedidos/usuario/${usuarioId}`, {
        headers: this.getAuthHeaders()
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async obtenerPedidoPorId(id) {
    try {
      const response = await fetch(`${API_BASE}/api/pedidos/${id}`, {
        headers: this.getAuthHeaders()
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ============ PAGOS (MERCADO PAGO) ============
  async crearPago(orderId, usuarioId, email) {
    try {
      const response = await fetch(`${API_BASE}/api/pagos/crear`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ orderId, usuarioId, email })
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async obtenerEstadoPago(paymentId) {
    try {
      const response = await fetch(`${API_BASE}/api/pagos/estado/${paymentId}`, {
        headers: this.getAuthHeaders()
      });
      return await response.json();
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  logout() {
    this.token = null;
    localStorage.removeItem('token');
  }
}

export default new ApiService();
