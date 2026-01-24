# 📦 Flujo Completo: Comprar y Ver Pedidos

## ✅ Lo que se ha implementado:

1. **Página "Mis Pedidos"** (`/orders`)
   - Muestra todos los pedidos del usuario autenticado
   - Despliega estado del pedido, total, fecha, dirección
   - Lista los productos de cada pedido

2. **Integración Backend-Frontend**
   - Nueva ruta en backend: `GET /api/pedidos/mis-pedidos`
   - Nuevo método en orderController: `obtenerMisPedidos()`
   - Método en API service: `pedidosAPI.obtenerMisPedidos()`

3. **Mejoras al Checkout**
   - Después de comprar, limpia el carrito automáticamente
   - Redirige a la página de pedidos (no a home)

4. **Link en Header**
   - "Mis Pedidos" aparece en el menú cuando estás logueado
   - Solo visible para usuarios autenticados

---

## 🧪 Prueba Completa (Paso a Paso):

### Paso 1: Asegúrate que el backend esté corriendo
```bash
cd backend
npm start
# Deberías ver: ✅ Servidor corriendo en puerto 5000
```

### Paso 2: Recarga el frontend (Ctrl+Shift+R para limpiar caché)

### Paso 3: Login
- Email: `admin@licoreria.com`
- Password: `admin123456`

### Paso 4: Crea un producto (si quieres, o salta al Paso 5)
- Click en "Agregar Producto"
- Rellena los campos
- Click "Crear Producto"

### Paso 5: Compra productos
1. En la home, click "Agregar al carrito" en 2-3 productos
2. Verás el contador del carrito actualizado en el header
3. Click en "Carrito (N)"

### Paso 6: Realiza el checkout
1. En la página del carrito, verás los productos
2. Ingresa una dirección: ej. "Calle 123, Buenos Aires"
3. Click en "Comprar ($XXX)"
4. ✅ Deberías ver: "¡Compra exitosa!"
5. Automáticamente te redirige a "Mis Pedidos"

### Paso 7: Verifica tu pedido
- En la página "Mis Pedidos" verás:
  - **ID del pedido** (ej: `pedido-1704567890123`)
  - **Fecha** de creación
  - **Total** de la compra
  - **Estado**: "Pendiente de confirmación"
  - **Dirección** de envío
  - **Tabla con productos** (nombre, cantidad, precio, subtotal)

### Paso 8: Prueba el link del header
- Click en "Mis Pedidos" en el header
- Deberías ver tu(s) pedido(s) listado(s)

---

## 🔍 Datos de Prueba

**Usuarios en mockData:**
- Admin: `admin@licoreria.com` / `admin123456` (rol: admin)
- Usuario: `user@example.com` / cualquier password (rol: usuario)

**Productos base:** 9 bebidas alcohólicas ($700 - $12,000)

---

## 📊 Información Guardada en Backend

Cada pedido en `mockData.pedidos` contiene:
```javascript
{
  _id: "pedido-1704567890123",          // ID único del pedido
  usuarioId: "admin1",                  // ID del usuario que lo creó
  productos: [
    {
      productoId: "1",
      nombre: "Cerveza Premium Quilmes 750ml",
      precio: 2500,
      cantidad: 1
    },
    // ... más productos
  ],
  total: 7500,                          // Total de la compra
  direccionEnvio: "Calle 123, Buenos Aires",
  estado: "pendiente",                  // Estado del pedido
  fechaCreacion: "2024-01-18T10:30:45.123Z"
}
```

---

## 🚀 Próximos Pasos (Opcionales):

1. **Admin puede ver todos los pedidos**: Crear ruta `/orders/admin`
2. **Actualizar estado de pedidos**: Cambiar estado "pendiente" → "confirmado" → "enviado" → "entregado"
3. **Integración con Mercado Pago**: Procesar pagos reales
4. **Notificaciones**: Enviar emails cuando cambia estado del pedido
5. **Historial de cambios**: Guardar cuándo y por quién se actualizó el estado

---

## ⚠️ Troubleshooting

**Problema:** "No veo mis pedidos en la página"
- ✅ Revisa que estés logueado
- ✅ Abre la consola (F12) y busca errores
- ✅ Verifica que el backend esté corriendo (`/api/info` debe responder)

**Problema:** "Error 404 en /api/pedidos/mis-pedidos"
- ✅ Reinicia el backend (`npm start`)
- ✅ Verifica que el token JWT sea válido

**Problema:** "El pedido se crea pero no aparece"
- ✅ El `usuarioId` debe coincidir entre frontend y backend
- ✅ Revisa que `req.user.uid` esté siendo pasado correctamente

---

## 💾 Datos Persisten en:

- **Frontend**: `localStorage` (carrito, usuario logueado)
- **Backend**: `mockData.pedidos` (en memoria, se pierde al reiniciar servidor)
- **Base de datos real**: Cuando migres a MongoDB real

---

¡Listo! Ahora puedes crear productos, comprarlos y ver tus pedidos. 🎉
