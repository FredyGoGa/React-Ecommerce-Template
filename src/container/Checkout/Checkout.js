import React, { useState } from "react";
import { useStateValue } from "../../StateProvider/StateProvider";
import CheckoutProduct from "../../components/CheckoutProduct/CheckoutProduct";
import { Container, Item, Card, Grid, Message, Button, Form, Input } from "semantic-ui-react";
import "./Checkout.css";
import SubTotal from "../../components/SubTotal/SubTotal";
import { pedidosAPI } from "../../services/api";
import { useHistory } from "react-router-dom";

function Checkout() {
  const history = useHistory();
  const [{ basket, user }, dispatch] = useStateValue();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [direccion, setDireccion] = useState("");
  const [success, setSuccess] = useState(false);

  // Calcular total
  const getTotal = () => {
    return basket?.reduce((total, item) => total + item.price, 0) || 0;
  };

  const handleCheckout = async () => {
    if (!direccion.trim()) {
      setError("Por favor ingresa una dirección de envío");
      return;
    }

    if (!user) {
      setError("Debes iniciar sesión para realizar una compra");
      return;
    }

    if (!direccion.trim()) {
      setError("Por favor ingresa una dirección de envío");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // PASO 1: Crear el pedido en el backend
      const productos = basket.map((item) => ({
        productoId: item.id,
        cantidad: 1,
        precio: item.price,
        nombre: item.title,
        imagen: item.imageUrl,
      }));

      console.log("📦 Paso 1: Creando pedido...");
      const pedidoResponse = await pedidosAPI.crear({
        usuarioId: user.uid,
        productos: productos,
        total: getTotal(),
        direccionEnvio: direccion,
      });

      const pedidoId = pedidoResponse.pedido._id;
      console.log("✅ Pedido creado:", pedidoId);

      // PASO 2: Crear preferencia de pago en Mercado Pago
      console.log("💳 Paso 2: Generando link de pago...");
      const pagosAPI = require("../../services/api").pagosAPI;
      
      const preferenciaResponse = await pagosAPI.crearPreferencia({
        pedidoId: pedidoId,
        usuarioId: user.uid,
        productos: productos,
        total: getTotal(),
        direccionEnvio: direccion,
      });

      console.log("✅ Preferencia creada:", preferenciaResponse);

      // PASO 3: Redirigir a Mercado Pago
      if (preferenciaResponse.isSandbox) {
        // En desarrollo: simular pago
        console.log("🧪 SANDBOX: Simulando pago...");
        setTimeout(() => {
          setSuccess(true);
          setLoading(false);
          dispatch({ type: "CLEAR_BASKET" });
          
          setTimeout(() => {
            history.push("/orders");
          }, 2000);
        }, 1500);
      } else {
        // En producción: redirigir a Mercado Pago
        console.log("🌐 PRODUCCIÓN: Redirigiendo a Mercado Pago...");
        window.location.href = preferenciaResponse.initPoint;
      }
    } catch (err) {
      console.error("❌ Error:", err);
      setError(err.message || "Error al procesar tu compra. Intenta nuevamente.");
      setLoading(false);
    }
  };

  return (
    <div className="checkout">
      <Container>
        <Grid doubling stackable>
          <Grid.Row>
            <Grid.Column width={8}>
              <div>
                {basket?.length === 0 ? (
                  <div className="checkout__warningMessage">
                    <Message warning>
                      <Message.Header>
                        🛒 Tu carrito está vacío
                      </Message.Header>
                      <p>
                        No tienes artículos en tu carrito. Haz click en "Agregar al carrito" en los productos para comprar.
                      </p>
                    </Message>
                  </div>
                ) : (
                  <div>
                    {success ? (
                      <Message positive>
                        <Message.Header>✅ ¡Procesando tu pago!</Message.Header>
                        <p>Estamos redirigiendo a Mercado Pago para completar tu compra de forma segura...</p>
                      </Message>
                    ) : (
                      <>
                        {basket?.length >= 2 ? (
                          <h2>Tu carrito ({basket.length} productos)</h2>
                        ) : (
                          <h2>Tu carrito (1 producto)</h2>
                        )}
                        <Card fluid className="checkout__card">
                          <Item.Group>
                            {basket?.map((item) => {
                              return (
                                <CheckoutProduct
                                  key={item.id}
                                  id={item.id}
                                  title={item.title}
                                  imageUrl={item.imageUrl}
                                  price={item.price}
                                  rating={item.rating}
                                ></CheckoutProduct>
                              );
                            })}
                          </Item.Group>
                        </Card>
                      </>
                    )}
                  </div>
                )}
              </div>
            </Grid.Column>
            {basket?.length > 0 && !success && (
              <div className="checkout__right">
                <Grid.Column width={6}>
                  <Card>
                    <Card.Content>
                      <Item.Group divided>
                        <SubTotal></SubTotal>
                      </Item.Group>

                      {error && (
                        <Message negative style={{ marginTop: "15px" }}>
                          {error}
                        </Message>
                      )}

                      <Form style={{ marginTop: "20px" }}>
                        <Form.Field required>
                          <label>📍 Dirección de envío</label>
                          <Input
                            placeholder="Calle, número, ciudad..."
                            value={direccion}
                            onChange={(e) => setDireccion(e.target.value)}
                            disabled={loading}
                          />
                        </Form.Field>
                        <Button
                          color="green"
                          fluid
                          loading={loading}
                          disabled={loading || !direccion.trim()}
                          onClick={handleCheckout}
                          style={{ marginTop: "15px" }}
                        >
                          {loading ? "Procesando..." : `Comprar ($${getTotal()})`}
                        </Button>
                      </Form>
                    </Card.Content>
                  </Card>
                </Grid.Column>
              </div>
            )}
          </Grid.Row>
        </Grid>
      </Container>
    </div>
  );
}

export default Checkout;
