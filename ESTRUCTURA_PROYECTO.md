# 📁 Estructura Completa del Proyecto

```
React-Ecommerce-Template/
│
├── 📂 src/                              (Frontend React)
│   ├── App.js
│   ├── index.js
│   ├── components/
│   │   ├── Header/
│   │   ├── Product/
│   │   ├── CheckoutProduct/
│   │   ├── AddProduct/
│   │   └── SubTotal/
│   ├── container/
│   │   ├── Home/
│   │   ├── Checkout/
│   │   ├── Login/
│   │   └── UploadImage/
│   ├── StateProvider/
│   ├── Reducer/
│   └── Firebase/
│
├── 📂 backend/                          (Nueva - Backend Express + MongoDB)
│   ├── 📂 config/
│   │   ├── database.js                 (Conexión MongoDB)
│   │   └── mercadopago.js              (Inicialización MercadoPago)
│   │
│   ├── 📂 models/                      (Esquemas MongoDB)
│   │   ├── Product.js                  (Modelo de productos)
│   │   ├── Order.js                    (Modelo de pedidos)
│   │   ├── Payment.js                  (Modelo de pagos)
│   │   └── User.js                     (Modelo de usuarios)
│   │
│   ├── 📂 controllers/                 (Lógica de negocio)
│   │   ├── productController.js        (CRUD de productos)
│   │   ├── orderController.js          (Gestión de pedidos)
│   │   ├── paymentController.js        (Procesamiento de pagos)
│   │   └── authController.js           (Autenticación y usuarios)
│   │
│   ├── 📂 routes/                      (Endpoints API)
│   │   ├── products.js                 (GET/POST/PUT/DELETE productos)
│   │   ├── orders.js                   (GET/POST/PUT pedidos)
│   │   ├── payments.js                 (POST pagos, webhook MercadoPago)
│   │   └── auth.js                     (Login, registro, perfil)
│   │
│   ├── 📂 middleware/
│   │   └── auth.js                     (JWT verification, permisos admin)
│   │
│   ├── 📂 data/
│   │   └── productos.js                (16 productos base)
│   │
│   ├── 📂 scripts/
│   │   └── seedProducts.js             (Script para cargar BD)
│   │
│   ├── server.js                       (Servidor Express principal)
│   ├── package.json                    (Dependencias)
│   ├── .env                            (Variables de entorno)
│   ├── .gitignore
│   ├── README.md                       (Documentación completa)
│   ├── QUICK_START.md                  (Guía rápida)
│   └── docs.html                       (Documentación interactiva)
│
├── package.json                        (Frontend)
├── README.md                           (Instrucciones originales)
├── INTEGRATION_GUIDE.md                (Guía de integración React-Backend)
└── ...
```

## 📊 Flujo de datos

```
Frontend (React)
    ↓
[LocalStorage Token]
    ↓
[HTTP Request con JWT]
    ↓
Backend Express
    ├── Middleware (autenticación)
    ├── Route (endpoint)
    ├── Controller (lógica)
    ├── Model (Mongoose)
    └── MongoDB
    ↓
[Respuesta JSON]
    ↓
Frontend (State/Redux)
    ↓
UI actualizada
```

## 🔗 Integración Frontend-Backend

### 1. Crear archivo de servicio
```
src/services/apiService.js
```

### 2. Usar en componentes
```javascript
import apiService from '../services/apiService';

// Login
const { token, usuario } = await apiService.login(email, password);

// Obtener productos
const { productos } = await apiService.obtenerProductos();

// Crear pedido
const { pedido } = await apiService.crearPedido(usuarioId, items, dirección);

// Crear pago en MercadoPago
const { url } = await apiService.crearPago(pedidoId, usuarioId, email);
window.location.href = url; // Redirigir a MercadoPago
```

## 🗂️ Archivos clave

### Backend
| Archivo | Propósito |
|---------|-----------|
| `server.js` | Punto de entrada, configura Express |
| `models/*` | Esquemas de BD |
| `controllers/*` | Lógica de negocio |
| `routes/*` | Definición de endpoints |
| `middleware/auth.js` | JWT y permisos |
| `.env` | Configuración sensible |

### Frontend
| Archivo | Propósito |
|---------|-----------|
| `src/services/apiService.js` | Comunica con backend |
| `src/StateProvider/` | Context API para estado global |
| `src/Reducer/` | Reducer de estado |

## 🚀 Inicio rápido

### Terminal 1 (Backend)
```bash
cd backend
npm install
npm run seed
npm run dev
```

### Terminal 2 (Frontend)
```bash
npm install
npm start
```

### Terminal 3 (MongoDB - si es local)
```bash
mongod
```

Luego abre: http://localhost:3000

## 📝 Variables de entorno necesarias

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/licoreria
MERCADOPAGO_ACCESS_TOKEN=TEST-xxxx
MERCADOPAGO_PUBLIC_KEY=APP_USR-xxxx
JWT_SECRET=tu_secret_seguro
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000
PORT=5000
```

### Frontend (.env - opcional)
```
REACT_APP_API_URL=http://localhost:5000
```

## 📋 Checklist de implementación

- [x] Estructura de carpetas backend
- [x] Modelos MongoDB (Product, Order, Payment, User)
- [x] Controllers con lógica completa
- [x] Rutas/endpoints API
- [x] Middleware JWT y autenticación
- [x] Integración MercadoPago
- [x] 16 productos base
- [x] Script seed para cargar datos
- [x] Documentación completa
- [ ] Integrar con Frontend React (próximo paso)

## 🔄 Próximos pasos recomendados

1. **Instalar dependencias backend**
   ```bash
   cd backend && npm install
   ```

2. **Ejecutar seed de productos**
   ```bash
   npm run seed
   ```

3. **Iniciar backend**
   ```bash
   npm run dev
   ```

4. **Crear servicio de API en React**
   - Usar archivo: `INTEGRATION_GUIDE.md`

5. **Integrar componentes React con backend**
   - Actualizar Home para usar `/api/productos/todos`
   - Crear formulario de login con `/api/auth/login`
   - Integrar checkout con `/api/pedidos` y `/api/pagos/crear`

6. **Probar endpoints**
   - Abrir: `backend/docs.html` en navegador
   - O usar Postman/Insomnia

## 🆘 Soporte

Para problemas:
1. Revisar `backend/README.md` - Documentación completa
2. Ver `backend/QUICK_START.md` - Guía rápida
3. Abrir `backend/docs.html` - Documentación interactiva

---

**Backend completamente funcional ✅**
Listo para integrar con Frontend React 🎉
