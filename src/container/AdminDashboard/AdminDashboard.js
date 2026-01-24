import React, { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Card,
  Statistic,
  Table,
  Button,
  Tab,
  Message,
  Loader,
} from "semantic-ui-react";
import { useAuth } from "../../hooks/useAuth";
import { pedidosAPI, productosAPI } from "../../services/api";
import { notifyError } from "../../utils/notifications";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPedidos: 0,
    totalProductos: 0,
    pedidosPendientes: 0,
    pedidosPagados: 0,
  });
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);

        // Obtener pedidos (todos - admin)
        const responseOrders = await pedidosAPI.obtenerTodosPedidos?.() ||
          (await fetch(
            "http://localhost:5000/api/pedidos?admin=true",
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          ).then((r) => r.json()));

        // Obtener productos
        const responseProducts = await productosAPI.obtenerTodos();

        const allOrders = responseOrders.pedidos || [];
        const allProducts = responseProducts.productos || responseProducts;

        setPedidos(allOrders);
        setStats({
          totalPedidos: allOrders.length,
          totalProductos: allProducts.length,
          pedidosPendientes: allOrders.filter(
            (p) => p.estado === "pendiente"
          ).length,
          pedidosPagados: allOrders.filter(
            (p) => p.estado === "pagado"
          ).length,
        });

        setLoading(false);
      } catch (error) {
        console.error("Error cargando datos:", error);
        notifyError("Error al cargar datos del dashboard");
        setLoading(false);
      }
    };

    cargarDatos();
  }, []);

  if (!user?.rol === "admin") {
    return (
      <Container style={{ marginTop: "50px" }}>
        <Message negative>
          <Message.Header>Acceso denegado</Message.Header>
          <p>No tienes permisos para ver este panel.</p>
        </Message>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container textAlign="center" style={{ marginTop: "100px" }}>
        <Loader active inline="centered" />
        <p>Cargando dashboard...</p>
      </Container>
    );
  }

  return (
    <div className="admin-dashboard">
      <Container>
        <h1>📊 Panel de Administración</h1>
        <p>Bienvenido, {user?.email}</p>

        {/* Estadísticas */}
        <Grid columns={4} doubling stackable style={{ marginBottom: "30px" }}>
          <Grid.Column>
            <Statistic>
              <Statistic.Value>{stats.totalPedidos}</Statistic.Value>
              <Statistic.Label>Pedidos Totales</Statistic.Label>
            </Statistic>
          </Grid.Column>
          <Grid.Column>
            <Statistic color="green">
              <Statistic.Value>{stats.pedidosPagados}</Statistic.Value>
              <Statistic.Label>Pagados</Statistic.Label>
            </Statistic>
          </Grid.Column>
          <Grid.Column>
            <Statistic color="orange">
              <Statistic.Value>{stats.pedidosPendientes}</Statistic.Value>
              <Statistic.Label>Pendientes</Statistic.Label>
            </Statistic>
          </Grid.Column>
          <Grid.Column>
            <Statistic>
              <Statistic.Value>{stats.totalProductos}</Statistic.Value>
              <Statistic.Label>Productos</Statistic.Label>
            </Statistic>
          </Grid.Column>
        </Grid>

        {/* Tabs */}
        <Tab
          panes={[
            {
              menuItem: "📦 Pedidos Recientes",
              render: () => (
                <Tab.Pane>
                  {pedidos.length === 0 ? (
                    <Message info>No hay pedidos aún.</Message>
                  ) : (
                    <Table celled>
                      <Table.Header>
                        <Table.Row>
                          <Table.HeaderCell>ID Pedido</Table.HeaderCell>
                          <Table.HeaderCell>Usuario</Table.HeaderCell>
                          <Table.HeaderCell>Total</Table.HeaderCell>
                          <Table.HeaderCell>Estado</Table.HeaderCell>
                          <Table.HeaderCell>Fecha</Table.HeaderCell>
                          <Table.HeaderCell>Acciones</Table.HeaderCell>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body>
                        {pedidos.slice(0, 10).map((pedido) => (
                          <Table.Row key={pedido._id}>
                            <Table.Cell>{pedido._id.substring(0, 8)}...</Table.Cell>
                            <Table.Cell>{pedido.usuarioId}</Table.Cell>
                            <Table.Cell>${pedido.total}</Table.Cell>
                            <Table.Cell>
                              <span
                                className={`status-${pedido.estado}`}
                              >
                                {pedido.estado}
                              </span>
                            </Table.Cell>
                            <Table.Cell>
                              {new Date(
                                pedido.fechaCreacion
                              ).toLocaleDateString("es-AR")}
                            </Table.Cell>
                            <Table.Cell>
                              <Button size="small" color="blue">
                                Ver
                              </Button>
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table>
                  )}
                </Tab.Pane>
              ),
            },
            {
              menuItem: "🔧 Configuración",
              render: () => (
                <Tab.Pane>
                  <Message info>
                    <Message.Header>Configuración del Sistema</Message.Header>
                    <p>
                      Funcionalidades adicionales disponibles próximamente:
                    </p>
                    <ul>
                      <li>Gestionar catálogo de productos</li>
                      <li>Actualizar estados de pedidos</li>
                      <li>Ver reportes de ventas</li>
                      <li>Gestionar usuarios</li>
                    </ul>
                  </Message>
                </Tab.Pane>
              ),
            },
          ]}
        />
      </Container>
    </div>
  );
}

export default AdminDashboard;
