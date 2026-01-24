import React, { useEffect, useState } from "react";
import { Container, Message, Button, Loader } from "semantic-ui-react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { useStateValue } from "../../StateProvider/StateProvider";
import { pagosAPI } from "../../services/api";

function CheckoutSuccess() {
  const history = useHistory();
  const location = useLocation();
  const [{ user }, dispatch] = useStateValue();
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const verificarPago = async () => {
      try {
        const params = new URLSearchParams(location.search);
        const pedidoId = params.get("pedidoId");
        const isTest = params.get("test");

        if (!pedidoId) {
          setError("ID de pedido no encontrado");
          setLoading(false);
          return;
        }

        console.log(`✅ Verificando pago del pedido: ${pedidoId}`);

        if (isTest) {
          // En modo test, simular webhook
          console.log("🧪 Simulando pago...");
          const result = await pagosAPI.testWebhook(pedidoId);
          console.log("✅ Pago simulado:", result);
        } else {
          // Verificar estado del pago
          const estadoPago = await pagosAPI.obtenerEstado(pedidoId);
          console.log("📊 Estado del pago:", estadoPago);
        }

        // Vaciar carrito
        dispatch({ type: "CLEAR_BASKET" });

        setSuccess(true);
        setLoading(false);
      } catch (err) {
        console.error("❌ Error verificando pago:", err);
        setError(err.message || "Error verificando el pago");
        setLoading(false);
      }
    };

    if (user) {
      verificarPago();
    } else {
      setError("Debes estar logueado");
      setLoading(false);
    }
  }, [location, user, dispatch]);

  if (loading) {
    return (
      <Container textAlign="center" style={{ marginTop: "100px" }}>
        <Loader active inline="centered" />
        <p>Verificando tu pago...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container style={{ marginTop: "50px" }}>
        <Message error>
          <Message.Header>Error en el pago</Message.Header>
          <p>{error}</p>
          <Link to="/checkout">
            <Button color="blue">Volver al carrito</Button>
          </Link>
        </Message>
      </Container>
    );
  }

  if (success) {
    return (
      <Container style={{ marginTop: "50px" }}>
        <Message positive>
          <Message.Header>✅ ¡Pago exitoso!</Message.Header>
          <p>Tu pedido ha sido confirmado. Puedes ver los detalles en "Mis Pedidos".</p>
          <Button.Group>
            <Link to="/orders">
              <Button color="green">Ver mis pedidos</Button>
            </Link>
            <Button.Or />
            <Link to="/">
              <Button color="blue">Volver a la tienda</Button>
            </Link>
          </Button.Group>
        </Message>
      </Container>
    );
  }

  return null;
}

export default CheckoutSuccess;
