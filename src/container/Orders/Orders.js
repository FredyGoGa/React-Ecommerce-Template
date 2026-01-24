import React, { useState, useEffect } from "react";
import { useStateValue } from "../../StateProvider/StateProvider";
import {
  Container,
  Table,
  Card,
  Button,
  Message,
  Grid,
  Loader,
  Label,
} from "semantic-ui-react";
import "./Orders.css";
import { Link } from "react-router-dom";
import { pedidosAPI } from "../../services/api";

function Orders() {
  const [{ user }] = useStateValue();
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const cargarPedidos = async () => {
      try {
        setLoading(true);
        const response = await pedidosAPI.obtenerMisPedidos();
        
        if (response.success) {
          setPedidos(response.pedidos || []);
        } else {
          setError(response.error || "Error al cargar pedidos");
        }
      } catch (err) {
        console.error("❌ Error cargando pedidos:", err);
        setError(err.message || "Error al cargar pedidos");
      } finally {
        setLoading(false);
      }
    };

    cargarPedidos();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case "pendiente":
        return "orange";
      case "confirmado":
        return "blue";
      case "enviado":
        return "purple";
      case "entregado":
        return "green";
      case "cancelado":
        return "red";
      default:
        return "grey";
    }
  };

  const getStatusLabel = (status) => {
    const labels = {
      pendiente: "Pendiente de confirmación",
      confirmado: "Confirmado",
      enviado: "En camino",
      entregado: "Entregado",
      cancelado: "Cancelado",
    };
    return labels[status] || status;
  };

  if (!user) {
    return (
      <Container>
        <Message warning>
          <Message.Header>Debes iniciar sesión</Message.Header>
          <p>Para ver tus pedidos, debes estar logueado.</p>
          <Link to="/login">
            <Button color="blue">Ir a Login</Button>
          </Link>
        </Message>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container textAlign="center" style={{ marginTop: "50px" }}>
        <Loader active inline="centered" />
        <p>Cargando pedidos...</p>
      </Container>
    );
  }

  return (
    <div className="orders">
      <Container>
        <h1>📦 Mis Pedidos</h1>

        {error && <Message negative>{error}</Message>}

        {pedidos.length === 0 ? (
          <Message info>
            <Message.Header>Sin pedidos</Message.Header>
            <p>Aún no tienes pedidos realizados.</p>
            <Link to="/">
              <Button color="green">Ir a comprar</Button>
            </Link>
          </Message>
        ) : (
          <Grid>
            {pedidos.map((pedido) => (
              <Grid.Column width={16} key={pedido._id}>
                <Card fluid>
                  <Card.Content>
                    <Grid columns={3} divided>
                      <Grid.Column>
                        <div className="order__info">
                          <strong>Pedido ID:</strong>
                          <p className="order__id">{pedido._id}</p>
                        </div>
                      </Grid.Column>
                      <Grid.Column>
                        <div className="order__info">
                          <strong>Fecha:</strong>
                          <p>
                            {new Date(pedido.fechaCreacion).toLocaleDateString(
                              "es-AR"
                            )}
                          </p>
                        </div>
                      </Grid.Column>
                      <Grid.Column>
                        <div className="order__info">
                          <strong>Total:</strong>
                          <p className="order__total">${pedido.total}</p>
                        </div>
                      </Grid.Column>
                    </Grid>

                    <Grid columns={2} divided style={{ marginTop: "1rem" }}>
                      <Grid.Column>
                        <div className="order__info">
                          <strong>Estado:</strong>
                          <Label
                            color={getStatusColor(pedido.estado)}
                            style={{ marginTop: "0.5rem" }}
                          >
                            {getStatusLabel(pedido.estado)}
                          </Label>
                        </div>
                      </Grid.Column>
                      <Grid.Column>
                        <div className="order__info">
                          <strong>Dirección de envío:</strong>
                          <p>{pedido.direccionEnvio}</p>
                        </div>
                      </Grid.Column>
                    </Grid>

                    <div className="order__products" style={{ marginTop: "1rem" }}>
                      <strong>Productos:</strong>
                      <Table celled compact>
                        <Table.Header>
                          <Table.Row>
                            <Table.HeaderCell>Producto</Table.HeaderCell>
                            <Table.HeaderCell textAlign="right">
                              Cantidad
                            </Table.HeaderCell>
                            <Table.HeaderCell textAlign="right">
                              Precio
                            </Table.HeaderCell>
                            <Table.HeaderCell textAlign="right">
                              Subtotal
                            </Table.HeaderCell>
                          </Table.Row>
                        </Table.Header>
                        <Table.Body>
                          {pedido.productos?.map((producto, idx) => (
                            <Table.Row key={idx}>
                              <Table.Cell>{producto.nombre || producto.productoId}</Table.Cell>
                              <Table.Cell textAlign="right">
                                {producto.cantidad}
                              </Table.Cell>
                              <Table.Cell textAlign="right">
                                ${producto.precio}
                              </Table.Cell>
                              <Table.Cell textAlign="right">
                                ${producto.precio * (producto.cantidad || 1)}
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table>
                    </div>
                  </Card.Content>
                </Card>
              </Grid.Column>
            ))}
          </Grid>
        )}
      </Container>
    </div>
  );
}

export default Orders;
