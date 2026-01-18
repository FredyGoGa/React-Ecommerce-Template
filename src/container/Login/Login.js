import React, { useState } from "react";
import { Container, Card, Form, Button, Grid, Message } from "semantic-ui-react";
import "./Login.css";
import { useHistory } from "react-router-dom";
import { useStateValue } from "../../StateProvider/StateProvider";
import { authAPI } from "../../services/api";

function Login() {
  //router
  const history = useHistory();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [{ user }, dispatch] = useStateValue();

  const loginUser = async (event) => {
    event.preventDefault();
    if (!email || !password) {
      setError("Por favor completa todos los campos");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Llamar al backend
      const response = await authAPI.login(email, password);
      
      console.log("✅ Login exitoso:", response);

      // Guardar token JWT
      localStorage.setItem("token", response.token);

      // Guardar datos del usuario
      const userData = {
        uid: response.usuario.id || response.usuario._id,
        email: response.usuario.email,
        displayName: response.usuario.nombre,
        rol: response.usuario.rol || "usuario", // admin o usuario
        metadata: { creationTime: new Date().toISOString() }
      };
      
      localStorage.setItem("authUser", JSON.stringify(userData));

      // Actualizar state global
      dispatch({ type: "SET_USER", user: userData });

      setLoading(false);
      history.push("/");
    } catch (err) {
      console.error("❌ Error en login:", err);
      setError(err.message || "Error al iniciar sesión. Intenta nuevamente.");
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <Container>
        <Grid centered columns={3} doubling stackable>
          <Grid.Column>
            <h2>Sign In</h2>

            {error && <Message negative>{error}</Message>}

            <Card>
              <Form className="login__form" onSubmit={loginUser}>
                <Form.Field required>
                  <label>E-mail</label>
                  <input
                    placeholder="tu@email.com"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </Form.Field>
                <Form.Field required>
                  <label>Contraseña</label>
                  <input
                    placeholder="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </Form.Field>
                <Button 
                  color="green" 
                  type="submit" 
                  loading={loading}
                  disabled={loading}
                >
                  {loading ? "Iniciando..." : "Iniciar sesión"}
                </Button>
              </Form>
              <Card.Content extra>
                <p style={{ fontSize: "12px", color: "#999" }}>
                  <strong>Demo:</strong> admin@licoreria.com / admin123456
                </p>
              </Card.Content>
            </Card>
          </Grid.Column>
        </Grid>
      </Container>
    </div>
  );
}

export default Login;
