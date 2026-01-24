import React from "react";
import { Container, Message, Button } from "semantic-ui-react";
import { Link } from "react-router-dom";

function CheckoutPending() {
  return (
    <Container style={{ marginTop: "50px" }}>
      <Message warning>
        <Message.Header>⏳ Pago pendiente</Message.Header>
        <p>
          Tu pago está siendo procesado. Puede tardar unos minutos en
          confirmarse. Puedes ver el estado en "Mis Pedidos".
        </p>
        <Button.Group>
          <Link to="/orders">
            <Button color="blue">Ver mis pedidos</Button>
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

export default CheckoutPending;
