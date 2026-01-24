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

    setLoading(true);
    setError("");

    try {
      // Transformar basket al formato del backend
      const productos = basket.map((item) => ({
        productoId: item.id,
        cantidad: 1,
        precio: item.price,
      }));

      // Crear pedido en el backend
      const pedido = await pedidosAPI.crear({
        usuarioId: user.uid,
        productos: productos,
        total: getTotal(),
        direccionEnvio: direccion,
      });

      console.log("✅ Pedido creado:", pedido);

      // Vaciar carrito en el estado global
      dispatch({ type: "CLEAR_BASKET" });

      setSuccess(true);
      setDireccion("");
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        history.push("/orders");
      }, 2000);
    } catch (err) {
      console.error("❌ Error al crear pedido:", err);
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
                        <Message.Header>✅ ¡Compra exitosa!</Message.Header>
                        <p>Tu pedido ha sido registrado. Serás redirigido a la tienda.</p>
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
