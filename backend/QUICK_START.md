# ⚡ Quick Start - Backend Licorería

## 🚀 Empezar en 5 minutos

### 1. Instalar y configurar
```bash
cd backend
npm install
```

### 2. Asegurar MongoDB está corriendo
```bash
# En otra terminal
mongod
```

### 3. Cargar datos iniciales (opcional)
```bash
npm run seed
```

### 4. Iniciar servidor
```bash
npm run dev
```

✅ **Backend corriendo en:** http://localhost:5000

---

## 🧪 Pruebas rápidas

### Test 1: Verificar servidor
```bash
curl http://localhost:5000/api/health
```

Respuesta esperada:
```json
{"success": true, "mensaje": "Backend de Licorería funcionando correctamente ✅"}
```

### Test 2: Obtener productos
```bash
curl http://localhost:5000/api/productos/todos
```

### Test 3: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@licoreria.com",
    "password": "admin123456"
  }'
```

Deberías recibir un `token` que se usa en siguientes solicitudes.

### Test 4: Crear producto (con token)
```bash
curl -X POST http://localhost:5000/api/productos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <PEGA_TOKEN_AQUI>" \
  -d '{
    "nombre": "Cerveza Nueva",
    "categoria": "Cervezas",
    "precio": 3500,
    "stock": 50
  }'
```

---

## 📦 Estructura del proyecto

```
backend/
├── config/           # Configuraciones (BD, MercadoPago)
├── models/           # Esquemas MongoDB
├── controllers/      # Lógica de negocio
├── routes/           # Endpoints API
├── middleware/       # JWT, errores
├── data/             # Datos iniciales
├── scripts/          # Scripts (seed)
├── server.js         # Servidor principal
├── package.json
├── .env
└── README.md
```

---

## 🔑 Credenciales de prueba (después de seed)

- **Email:** admin@licoreria.com
- **Contraseña:** admin123456
- **Rol:** admin

---

## 📍 Endpoints principales

```
GET  /api/productos/todos                    → Listar productos
POST /api/auth/login                         → Login
POST /api/auth/registrar                     → Crear usuario
POST /api/pedidos                            → Crear pedido
POST /api/pagos/crear                        → Crear pago (MercadoPago)
```

Ver `README.md` para documentación completa.

---

## 🆘 Problemas comunes

**MongoDB no conecta:**
- ¿Está mongod corriendo? → `mongod` en otra terminal
- ¿MONGODB_URI es correcto? → Verificar en `.env`

**"Cannot find module":**
- Ejecutar: `npm install`

**CORS error:**
- El frontend debe estar en `http://localhost:3000`
- Editar FRONTEND_URL en `.env` si es diferente

**Token inválido:**
- Incluir "Bearer " antes del token
- Headers: `Authorization: Bearer TOKEN_AQUI`

---

## 📞 Contacto / Soporte

Para preguntas sobre la API, revisar `README.md` o contactar al desarrollador.
