# 🍷 Backend Licorería - API REST Express + MongoDB

Backend completo para plataforma de e-commerce de licorería con integración a Mercado Pago.

## 📋 Contenido

- ✅ 16 productos base de diferentes categorías
- ✅ Autenticación JWT
- ✅ Gestión de productos
- ✅ Sistema de pedidos
- ✅ Integración Mercado Pago
- ✅ Rol de administrador

## 🚀 Instalación

### 1. Instalar dependencias

```bash
cd backend
npm install
```

### 2. Configurar MongoDB

Opción A: Local
```bash
# Asegúrate de tener MongoDB corriendo localmente
mongod
```

Opción B: MongoDB Atlas (en la nube)
```
1. Crear cuenta en https://www.mongodb.com/cloud/atlas
2. Crear cluster
3. Copiar connection string
```

### 3. Variables de entorno

Editar `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/licoreria
MERCADOPAGO_ACCESS_TOKEN=TEST-xxxxxxxxxxxx
MERCADOPAGO_PUBLIC_KEY=APP_USR-xxxxxxxxxxxx
JWT_SECRET=tu_secret_muy_seguro
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000
PORT=5000
```

### 4. Cargar datos iniciales

```bash
npm run seed
```

Esto creará:
- 16 productos en diferentes categorías
- Usuario admin (admin@licoreria.com / admin123456)

### 5. Iniciar servidor

```bash
npm run dev
```

Servidor ejecutándose en: `http://localhost:5000`

---

## 📍 Endpoints de la API

### 🔐 Autenticación - `/api/auth`

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|----------------|
| POST | `/registrar` | Registrar usuario | No |
| POST | `/login` | Login usuario | No |
| GET | `/me` | Obtener datos usuario | JWT |
| PUT | `/perfil` | Actualizar perfil | JWT |
| PUT | `/password` | Cambiar contraseña | JWT |
| GET | `/usuarios` | Listar usuarios (admin) | JWT + Admin |

**Ejemplo Registrar:**
```json
POST /api/auth/registrar
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "miPassword123",
  "telefono": "1123456789"
}
```

**Respuesta:**
```json
{
  "success": true,
  "mensaje": "Usuario registrado exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": {
    "id": "65a1234b...",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "rol": "usuario"
  }
}
```

**Ejemplo Login:**
```json
POST /api/auth/login
{
  "email": "juan@example.com",
  "password": "miPassword123"
}
```

---

### 📦 Productos - `/api/productos`

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|----------------|
| GET | `/todos` | Listar todos | No |
| GET | `/categorias` | Listar categorías | No |
| GET | `/categoria/:categoria` | Productos por categoría | No |
| GET | `/:id` | Obtener producto | No |
| POST | `/` | Crear producto | JWT + Admin |
| PUT | `/:id` | Actualizar producto | JWT + Admin |
| DELETE | `/:id` | Eliminar producto | JWT + Admin |

**Ejemplo Obtener Productos:**
```bash
GET /api/productos/todos?ordenar=precio-asc&categoria=Vinos

Parámetros query:
- categoria: Cervezas|Vinos|Destilados|Espirituosas|Licores|Mixers|Refrescos
- ordenar: precio-asc|precio-desc|rating
```

**Respuesta:**
```json
{
  "success": true,
  "total": 16,
  "productos": [
    {
      "_id": "65a1234b...",
      "nombre": "Cerveza Premium Quilmes 750ml",
      "precio": 2500,
      "stock": 50,
      "categoria": "Cervezas",
      "gradoAlcohol": 4.9,
      "volumen": "750ml",
      "marca": "Quilmes",
      "rating": 4.2
    }
  ]
}
```

**Ejemplo Crear Producto (Admin):**
```json
POST /api/productos
Authorization: Bearer TOKEN

{
  "nombre": "Cerveza Nueva 750ml",
  "descripcion": "Cerveza artesanal nueva",
  "categoria": "Cervezas",
  "precio": 3500,
  "stock": 40,
  "gradoAlcohol": 5.5,
  "volumen": "750ml",
  "marca": "Cervecería Local"
}
```

---

### 📋 Pedidos - `/api/pedidos`

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|----------------|
| POST | `/` | Crear pedido | JWT |
| GET | `/:id` | Obtener pedido | JWT |
| GET | `/usuario/:usuarioId` | Pedidos del usuario | JWT |
| GET | `/` | Todos los pedidos | JWT + Admin |
| PUT | `/:id/estado` | Actualizar estado | JWT + Admin |
| PUT | `/:id/cancelar` | Cancelar pedido | JWT |

**Ejemplo Crear Pedido:**
```json
POST /api/pedidos
Authorization: Bearer TOKEN

{
  "usuarioId": "65a1234b...",
  "productos": [
    {
      "productoId": "65a1234b...",
      "cantidad": 2
    },
    {
      "productoId": "65a5678c...",
      "cantidad": 1
    }
  ],
  "direccionEnvio": {
    "calle": "Avenida Siempreviva",
    "numero": "742",
    "ciudad": "Buenos Aires",
    "provincia": "Buenos Aires",
    "codigoPostal": "1425",
    "pais": "Argentina"
  }
}
```

**Respuesta:**
```json
{
  "success": true,
  "mensaje": "Pedido creado exitosamente",
  "pedido": {
    "_id": "65a1234b...",
    "usuarioId": "65a1234b...",
    "total": 8500,
    "estado": "pendiente",
    "productos": [
      {
        "productoId": "65a1234b...",
        "nombre": "Cerveza Premium",
        "precio": 2500,
        "cantidad": 2
      }
    ],
    "createdAt": "2024-01-13T10:30:00Z"
  }
}
```

**Ejemplo Actualizar Estado (Admin):**
```json
PUT /api/pedidos/65a1234b.../estado
Authorization: Bearer ADMIN_TOKEN

{
  "estado": "enviado",
  "numeroSeguimiento": "AR123456789",
  "notasAdmin": "Enviado por correo rápido"
}
```

Estados disponibles: `pendiente`, `pagado`, `enviado`, `entregado`, `cancelado`

---

### 💳 Pagos (MercadoPago) - `/api/pagos`

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|----------------|
| POST | `/crear` | Crear pago | JWT |
| GET | `/estado/:paymentId` | Estado del pago | JWT |
| GET | `/webhook` | Webhook MercadoPago | Pública |
| GET | `/` | Todos los pagos | JWT + Admin |
| GET | `/usuario/:usuarioId` | Pagos de usuario | JWT + Admin |

**Ejemplo Crear Pago:**
```json
POST /api/pagos/crear
Authorization: Bearer TOKEN

{
  "orderId": "65a1234b...",
  "usuarioId": "65a1234b...",
  "email": "juan@example.com"
}
```

**Respuesta:**
```json
{
  "success": true,
  "mensaje": "Preferencia de pago creada",
  "paymentId": "1234567890",
  "url": "https://www.mercadopago.com.ar/checkout/...",
  "qrCode": "00020126...",
  "linkPago": "https://www.mercadopago.com.ar/checkout/..."
}
```

El cliente es redirigido a MercadoPago. Una vez completado el pago, MercadoPago envia una notificación al webhook que actualiza automáticamente el estado de la orden.

---

## 🔒 Autenticación

### Obtener Token

```javascript
// Frontend (React)
const login = async () => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'usuario@example.com',
      password: 'password123'
    })
  });
  
  const data = await response.json();
  const token = data.token;
  
  // Guardar token en localStorage
  localStorage.setItem('token', token);
};
```

### Usar Token en Solicitudes

```javascript
// Agregar token en headers
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
};

fetch('http://localhost:5000/api/productos/todos', { headers })
```

---

## 📊 Estructura BD (MongoDB)

### Colecciones

**Products:**
```javascript
{
  nombre: String,
  descripcion: String,
  categoria: String,
  precio: Number,
  stock: Number,
  gradoAlcohol: Number,
  volumen: String,
  marca: String,
  rating: Number,
  reviews: Array,
  activo: Boolean,
  createdAt: Date
}
```

**Orders:**
```javascript
{
  usuarioId: ObjectId,
  productos: Array,
  total: Number,
  estado: String,
  direccionEnvio: Object,
  metodoPago: String,
  mercadopagoId: String,
  createdAt: Date
}
```

**Payments:**
```javascript
{
  orderId: ObjectId,
  usuarioId: ObjectId,
  monto: Number,
  estado: String,
  mercadopagoId: String,
  qrCode: String,
  createdAt: Date
}
```

**Users:**
```javascript
{
  nombre: String,
  email: String,
  password: String (hashed),
  telefono: String,
  rol: String,
  activo: Boolean,
  createdAt: Date
}
```

---

## 🧪 Pruebas con Postman/Insomnia

### Importar colección

1. Crear nueva solicitud POST
2. URL: `http://localhost:5000/api/auth/login`
3. Body (JSON):
```json
{
  "email": "admin@licoreria.com",
  "password": "admin123456"
}
```
4. Copiar el `token` de la respuesta
5. Agregar a headers: `Authorization: Bearer <TOKEN>`

---

## 🔧 Troubleshooting

**Error: "Cannot find module"**
```bash
npm install
```

**Error: "MongoDB connection failed"**
```bash
# Verificar MongoDB está corriendo
mongod

# O usar MongoDB Atlas
# MONGODB_URI=mongodb+srv://usuario:pass@cluster.mongodb.net/licoreria
```

**Error: "CORS origin not allowed"**
```
Verificar en .env:
FRONTEND_URL=http://localhost:3000
```

**Error: "Token inválido"**
```
- Verificar token no esté expirado (7 días)
- Token debe incluir "Bearer " en Authorization
- JWT_SECRET debe coincidir en servidor
```

---

## 📱 Integración Frontend

Ver: `../src` para integración con React

Endpoints principales usados desde Frontend:
- `GET /api/productos/todos` - Listar productos
- `POST /api/auth/login` - Login
- `POST /api/pedidos` - Crear orden
- `POST /api/pagos/crear` - Crear pago (Mercado Pago)

---

## 📝 Notas

- Los datos de MercadoPago son **tokens de prueba**. Para producción, usar tokens reales
- Las contraseñas se encriptan con bcryptjs
- Los tokens JWT expiran en 7 días
- Stock se descuenta automáticamente al crear un pedido
- Las órdenes canceladas restauran el stock

---

## 📄 Licencia

Este proyecto es parte de React-Ecommerce-Template
