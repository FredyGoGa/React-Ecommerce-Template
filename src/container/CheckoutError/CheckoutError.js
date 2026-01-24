import React from "react";
import { Container, Message, Button } from "semantic-ui-react";
import { Link } from "react-router-dom";

function CheckoutError() {
  return (
    <Container style={{ marginTop: "50px" }}>
      <Message error>
        <Message.Header>❌ Pago rechazado</Message.Header>
        <p>
          Hubo un problema procesando tu pago. Por favor, verifica tus datos
          e intenta nuevamente.
        </p>
        <Button.Group>
          <Link to="/checkout">
            <Button color="orange">Reintentar pago</Button>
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

export default CheckoutError;
