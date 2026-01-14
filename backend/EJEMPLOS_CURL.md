# 📡 Ejemplos cURL - Prueba de Endpoints

Guía con ejemplos prácticos para probar todos los endpoints usando `curl` desde terminal.

## 🚀 Prerequisitos

- Backend corriendo en `http://localhost:5000`
- MongoDB conectado
- Base de datos seeded con `npm run seed`

---

## 🔐 AUTENTICACIÓN

### 1. Verificar servidor
```bash
curl http://localhost:5000/api/health
```

### 2. Login (Admin)
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@licoreria.com",
    "password": "admin123456"
  }'
```

**Guardar el token que recibas en una variable:**
```bash
TOKEN="eyJhbGciOiJIUzI1NiIs..."
```

### 3. Registrar nuevo usuario
```bash
curl -X POST http://localhost:5000/api/auth/registrar \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "password": "miPassword123",
    "telefono": "1123456789"
  }'
```

### 4. Obtener datos del usuario (requiere token)
```bash
TOKEN="tu_token_aqui"

curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Cambiar contraseña
```bash
TOKEN="tu_token_aqui"

curl -X PUT http://localhost:5000/api/auth/password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "passwordActual": "admin123456",
    "passwordNueva": "nuevaPassword123"
  }'
```

---

## 📦 PRODUCTOS

### 1. Obtener todos los productos
```bash
curl http://localhost:5000/api/productos/todos
```

### 2. Obtener con filtros
```bash
# Por categoría
curl "http://localhost:5000/api/productos/todos?categoria=Vinos"

# Ordenado por precio ascendente
curl "http://localhost:5000/api/productos/todos?ordenar=precio-asc"

# Ordenado por precio descendente
curl "http://localhost:5000/api/productos/todos?ordenar=precio-desc"

# Ordenado por rating
curl "http://localhost:5000/api/productos/todos?ordenar=rating"

# Categoría + ordenamiento
curl "http://localhost:5000/api/productos/todos?categoria=Cervezas&ordenar=precio-asc"
```

### 3. Obtener categorías disponibles
```bash
curl http://localhost:5000/api/productos/categorias
```

### 4. Obtener producto por ID
```bash
curl http://localhost:5000/api/productos/65a1234b...
```

### 5. Obtener productos por categoría
```bash
curl http://localhost:5000/api/productos/categoria/Vinos
```

### 6. Crear producto (Admin)
```bash
TOKEN="tu_token_admin"

curl -X POST http://localhost:5000/api/productos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "nombre": "Cerveza Artesanal Nueva",
    "descripcion": "Una cerveza artesanal especial",
    "categoria": "Cervezas",
    "precio": 4500,
    "stock": 30,
    "imagen": "cerveza-nueva.jpg",
    "gradoAlcohol": 6.2,
    "volumen": "500ml",
    "marca": "Cervecería Artesanal"
  }'
```

### 7. Actualizar producto (Admin)
```bash
TOKEN="tu_token_admin"

curl -X PUT http://localhost:5000/api/productos/65a1234b... \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "precio": 5000,
    "stock": 25
  }'
```

### 8. Eliminar producto (Admin)
```bash
TOKEN="tu_token_admin"

curl -X DELETE http://localhost:5000/api/productos/65a1234b... \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📋 PEDIDOS

### 1. Crear pedido
```bash
TOKEN="tu_token"

curl -X POST http://localhost:5000/api/pedidos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "usuarioId": "65a1234b...",
    "productos": [
      {
        "productoId": "65a5678...",
        "cantidad": 2
      },
      {
        "productoId": "65a9012...",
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
  }'
```

### 2. Obtener pedido por ID
```bash
TOKEN="tu_token"

curl http://localhost:5000/api/pedidos/65a1234b... \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Obtener pedidos del usuario
```bash
TOKEN="tu_token"

curl http://localhost:5000/api/pedidos/usuario/65a1234b... \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Obtener todos los pedidos (Admin)
```bash
TOKEN="tu_token_admin"

curl http://localhost:5000/api/pedidos \
  -H "Authorization: Bearer $TOKEN"

# Filtrar por estado
curl "http://localhost:5000/api/pedidos?estado=pagado" \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Actualizar estado del pedido (Admin)
```bash
TOKEN="tu_token_admin"

curl -X PUT http://localhost:5000/api/pedidos/65a1234b.../estado \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "estado": "enviado",
    "numeroSeguimiento": "AR123456789",
    "notasAdmin": "Enviado por correo rápido"
  }'
```

### 6. Cancelar pedido
```bash
TOKEN="tu_token"

curl -X PUT http://localhost:5000/api/pedidos/65a1234b.../cancelar \
  -H "Authorization: Bearer $TOKEN"
```

---

## 💳 PAGOS (MercadoPago)

### 1. Crear pago
```bash
TOKEN="tu_token"

curl -X POST http://localhost:5000/api/pagos/crear \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "orderId": "65a1234b...",
    "usuarioId": "65a1234b...",
    "email": "usuario@example.com"
  }'
```

**Respuesta incluye `url` para redirigir a MercadoPago**

### 2. Obtener estado del pago
```bash
TOKEN="tu_token"

curl http://localhost:5000/api/pagos/estado/65a1234b... \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Obtener todos los pagos (Admin)
```bash
TOKEN="tu_token_admin"

curl http://localhost:5000/api/pagos \
  -H "Authorization: Bearer $TOKEN"

# Filtrar por estado
curl "http://localhost:5000/api/pagos?estado=aprobado" \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Obtener pagos de un usuario (Admin)
```bash
TOKEN="tu_token_admin"

curl http://localhost:5000/api/pagos/usuario/65a1234b... \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🎯 Flujo completo de compra

### Paso 1: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@licoreria.com",
    "password": "admin123456"
  }'
```
Copiar `token` de la respuesta

### Paso 2: Obtener productos
```bash
curl http://localhost:5000/api/productos/todos
```
Copiar IDs de productos deseados

### Paso 3: Crear pedido
```bash
TOKEN="token_del_paso_1"
USUARIO_ID="tu_usuario_id"

curl -X POST http://localhost:5000/api/pedidos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "usuarioId": "'$USUARIO_ID'",
    "productos": [
      {"productoId": "id_producto_1", "cantidad": 2},
      {"productoId": "id_producto_2", "cantidad": 1}
    ],
    "direccionEnvio": {
      "calle": "Calle Principal",
      "numero": "123",
      "ciudad": "Buenos Aires",
      "provincia": "Buenos Aires",
      "codigoPostal": "1425",
      "pais": "Argentina"
    }
  }'
```
Copiar `pedido._id` de la respuesta

### Paso 4: Crear pago
```bash
TOKEN="token_del_paso_1"
PEDIDO_ID="id_del_paso_3"
USUARIO_ID="tu_usuario_id"

curl -X POST http://localhost:5000/api/pagos/crear \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "orderId": "'$PEDIDO_ID'",
    "usuarioId": "'$USUARIO_ID'",
    "email": "admin@licoreria.com"
  }'
```

### Paso 5: Ir a MercadoPago
Copiar `url` de la respuesta anterior y abrir en navegador

### Paso 6: Verificar estado del pago
```bash
TOKEN="token_del_paso_1"

curl http://localhost:5000/api/pagos/estado/id_del_pago \
  -H "Authorization: Bearer $TOKEN"
```

---

## ⚙️ Tips útiles

### Guardar token en variable para reutilizar
```bash
# Login y guardar token
RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@licoreria.com",
    "password": "admin123456"
  }')

TOKEN=$(echo $RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Token: $TOKEN"
```

### Formatear respuesta JSON (requiere `jq`)
```bash
curl http://localhost:5000/api/productos/todos | jq .
```

### Ver headers de respuesta
```bash
curl -i http://localhost:5000/api/productos/todos
```

### Usar archivo JSON externo
```bash
curl -X POST http://localhost:5000/api/pedidos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d @pedido.json
```

Donde `pedido.json` contiene:
```json
{
  "usuarioId": "65a1234b...",
  "productos": [...],
  "direccionEnvio": {...}
}
```

---

## 🔍 Troubleshooting

### Error: "Cannot GET /api/..."
- Verificar que backend esté corriendo: `npm run dev`
- Verificar URL es correcta

### Error: "Token inválido"
- Token debe incluir "Bearer " en header
- Verificar token no esté expirado

### Error: "CORS error"
- Verificar FRONTEND_URL en `.env`
- Debe coincidir con origen de la solicitud

### Error: "MongoDB connection failed"
- Verificar MongoDB está corriendo
- Verificar MONGODB_URI en `.env`

---

## 📚 Recursos

- [cURL Documentation](https://curl.se/docs/)
- [JSON Format Validator](https://jsonlint.com/)
- [MercadoPago API Docs](https://www.mercadopago.com/developers/es/reference)
- [MongoDB Query Documentation](https://docs.mongodb.com/manual/)

