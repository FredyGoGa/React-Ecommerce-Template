# 💳 INTEGRACIÓN MERCADO PAGO - Guía Completa

## 🎯 Estado Actual

✅ **Backend implementado:**
- Endpoint `POST /api/pagos/crear-preferencia` → Genera link de Mercado Pago
- Endpoint `POST /api/pagos/webhook` → Recibe confirmación de pago
- Manejo de payloads tanto en MOCK como BD real
- Reducción automática de stock al confirmar pago

✅ **Frontend implementado:**
- Checkout con flujo Mercado Pago
- Páginas de éxito/error/pendiente
- Simulador de pago en SANDBOX
- API service completo

---

## 🚀 QUICKSTART - Prueba Local en 5 Minutos

### 1️⃣ Asegúrate que el backend esté corriendo
```bash
cd backend
npm start
# Deberías ver: ✅ Servidor corriendo en puerto 5000
```

### 2️⃣ Recarga el frontend
```bash
# En otra terminal
cd .
npm start
# Abre http://localhost:3000
```

### 3️⃣ Haz una compra de prueba
1. **Login**: `admin@licoreria.com` / `admin123456`
2. **Agrega 2-3 productos al carrito**
3. **Click en "Carrito"**
4. **Ingresa dirección**: "Calle 123, Buenos Aires"
5. **Click "Comprar con Mercado Pago"**
6. **En SANDBOX**: Verás mensaje de pago simulado ✅
7. **Automáticamente**: Irás a "Mis Pedidos" con el pedido pagado

---

## 🔧 CONFIGURACIÓN PARA PRE-PRODUCCIÓN

### Paso 1: Crear Cuenta en Mercado Pago

1. Ir a: https://www.mercadopago.com.ar/developers/panel
2. Crear cuenta/iniciar sesión
3. Ir a "Credenciales" → "Producción"
4. Copiar:
   - **Access Token**: `MERCADOPAGO_ACCESS_TOKEN`
   - **Public Key**: `MERCADOPAGO_PUBLIC_KEY`

### Paso 2: Actualizar Variables de Entorno

**En `backend/.env`:**
```bash
MERCADOPAGO_ACCESS_TOKEN=PROD_1234567890123456789...
MERCADOPAGO_PUBLIC_KEY=PROD_1234567890123456789...
NODE_ENV=production
USE_MOCK_DB=false
```

**En `backend/.env` (MongoDB):**
```bash
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/licoreria?retryWrites=true&w=majority
```

### Paso 3: Verificar Configuración

```bash
# Test que Mercado Pago esté configurado
curl -X POST http://localhost:5000/api/pagos/crear-preferencia \
  -H "Authorization: Bearer TOKEN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "pedidoId": "pedido-123",
    "usuarioId": "user1",
    "productos": [{"productoId": "1", "nombre": "Cerveza", "precio": 2500, "cantidad": 1}],
    "total": 2500,
    "direccionEnvio": "Calle 123"
  }'
```

---

## 📊 FLUJO COMPLETO DE PAGO

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Usuario llena carrito y checkout                         │
│    └─ Click "Comprar con Mercado Pago"                      │
└──────────────────┬──────────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────────┐
│ 2. Frontend crea PEDIDO en backend                          │
│    POST /api/pedidos                                        │
│    └─ Respuesta: pedidoId, total, dirección                 │
└──────────────────┬──────────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────────┐
│ 3. Frontend pide PREFERENCIA DE PAGO                        │
│    POST /api/pagos/crear-preferencia                        │
│    ├─ Modo PRODUCCIÓN: Link real de Mercado Pago           │
│    └─ Modo SANDBOX: Simula pago exitoso                    │
└──────────────────┬──────────────────────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
   SANDBOX              PRODUCCIÓN
        │                     │
        ▼                     ▼
    Simular pago      Mercado Pago (externa)
    (frontend)        Usuario completa pago
        │             └─ Retorna a /checkout-success
        │                    ▲
        └────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────────┐
│ 4. Webhook de Mercado Pago confirma pago                    │
│    POST /api/pagos/webhook (desde servidores MP)            │
│    └─ Actualiza estado pedido: "pagado"                     │
│    └─ Reduce stock de productos                             │
│    └─ Crea registro de pago                                 │
└──────────────────┬──────────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────────┐
│ 5. Usuario ve confirmación en "Mis Pedidos"                 │
│    Estado: PAGADO ✅                                        │
│    Stock reducido automáticamente                           │
│    Email de confirmación (opcional - implementar después)   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🧪 TESTING

### Test en Sandbox (Sin dinero real)

```bash
# Simular pago exitoso
curl -X POST http://localhost:5000/api/pagos/test-webhook \
  -H "Content-Type: application/json" \
  -d '{"pedidoId": "pedido-test-123"}'
```

### Tarjetas de prueba Mercado Pago
- **Aprobada**: 4111 1111 1111 1111 (exp: cualquiera, CVV: 123)
- **Rechazada**: 4000 0000 0000 0002 (exp: cualquiera, CVV: 123)
- **Pending**: 5555 5555 5555 4444 (exp: cualquiera, CVV: 123)

---

## 🔐 SEGURIDAD

### Headers en Webhook
```javascript
// Mercado Pago envía estas notificaciones:
// POST /api/pagos/webhook?type=payment&data[id]=123&data[external_reference]=pedido-xxx
// 
// Implementamos verificación de:
// ✓ Que el webhook venga de IP de Mercado Pago (produción)
// ✓ Que el pedido exista en BD
// ✓ Que el estado sea válido (approved/pending/rejected)
```

### Variables Sensibles
```bash
# NUNCA commitear:
✗ MERCADOPAGO_ACCESS_TOKEN
✗ JWT_SECRET
✗ MONGODB_URI (con password)

# Usar en .env (que está en .gitignore)
# O en variables de entorno de deployment
```

---

## 📱 PRÓXIMOS PASOS (DESPUÉS DE PRE-PRODUCCIÓN)

1. **Email de confirmación**
   - Cuando pago es aprobado
   - Detalles del pedido + tracking

2. **SMS de notificación**
   - Usando Twilio o similar
   - "Tu pedido #XXX ha sido confirmado"

3. **Admin dashboard**
   - Ver todos los pagos
   - Cambiar estado de pedidos
   - Reportes de ingresos

4. **Validaciones adicionales**
   - Verificar IP del webhook
   - Timeout en pedidos no pagados (cancelar automáticamente)
   - Rate limiting en checkout

5. **Integraciones**
   - Shipment tracking
   - QR para retiro en sucursal
   - Métodos de pago alternativos

---

## ⚠️ TROUBLESHOOTING

### Problema: "Error 401 en Mercado Pago"
**Solución:**
- Verificar que `MERCADOPAGO_ACCESS_TOKEN` sea válido
- Copiar desde https://www.mercadopago.com.ar/developers/panel
- En SANDBOX: tokens empiezan con `TEST-`
- En PRODUCCIÓN: tokens empiezan con `PROD-`

### Problema: "Webhook no recibe notificaciones"
**Solución:**
- En SANDBOX: Usar `npm run dev` + ngrok para URL pública
- Configurar URL correcta en Mercado Pago dashboard
- Verificar que `BACKEND_URL` sea correcto en .env

### Problema: "Stock no se reduce"
**Solución:**
- Verificar que webhook se reciba correctamente (ver logs)
- Verificar que estado del pago sea "approved"
- En MOCK: mockData.pedidos debe tener el producto

### Problema: "Usuario no ve pedido pagado"
**Solución:**
- Recargar página de Mis Pedidos
- Verificar que JWT token sea válido
- Verificar que `usuarioId` del pedido = `user.uid`

---

## 📞 CONTACTO Y SOPORTE

**Mercado Pago:**
- Documentación: https://developers.mercadopago.com.ar
- Centro de ayuda: https://www.mercadopago.com.ar/developers/es/support

**Nuestro Proyecto:**
- Repositorio: https://github.com/FredyGoGa/React-Ecommerce-Template
- Issues: Reportar en GitHub

---

¡Listo para pre-producción! 🚀
