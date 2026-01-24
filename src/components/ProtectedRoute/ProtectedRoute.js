import React from "react";
import { Route, Redirect } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Container, Message, Button } from "semantic-ui-react";
import { Link } from "react-router-dom";

/**
 * Componente para proteger rutas que requieren autenticación
 * Uso: <ProtectedRoute path="/protected" component={Component} />
 */
export const ProtectedRoute = ({ component: Component, ...rest }) => {
  const { isAuthenticated } = useAuth();

  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? (
          <Component {...props} />
        ) : (
          <Container style={{ marginTop: "50px" }}>
            <Message warning>
              <Message.Header>⚠️ Acceso denegado</Message.Header>
              <p>Debes iniciar sesión para acceder a esta página.</p>
              <Link to="/login">
                <Button color="blue">Ir a Login</Button>
              </Link>
            </Message>
          </Container>
        )
      }
    />
  );
};

/**
 * Componente para proteger rutas solo para administradores
 * Uso: <AdminRoute path="/admin" component={AdminPanel} />
 */
export const AdminRoute = ({ component: Component, ...rest }) => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated && isAdmin ? (
          <Component {...props} />
        ) : (
          <Container style={{ marginTop: "50px" }}>
            <Message negative>
              <Message.Header>❌ Acceso denegado</Message.Header>
              <p>Solo los administradores pueden acceder a esta sección.</p>
              <Link to="/">
                <Button color="blue">Volver a inicio</Button>
              </Link>
            </Message>
          </Container>
        )
      }
    />
  );
};

export default ProtectedRoute;
