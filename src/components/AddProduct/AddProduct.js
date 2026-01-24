import React, { useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Grid,
  Progress,
  Message,
} from "semantic-ui-react";
import "./AddProduct.css";
import { useStateValue } from "../../StateProvider/StateProvider";
import { Link, useHistory } from "react-router-dom";
import { productosAPI } from "../../services/api";

function AddProduct() {
  const history = useHistory();
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState();
  const [rating, setRating] = useState();
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [{ user }, dispatch] = useStateValue();

  const handleChange = (event) => {
    if (event.target.files[0]) {
      setImage(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    // Validar que la imagen fue seleccionada
    if (!image) {
      setError("Por favor selecciona una imagen");
      return;
    }

    if (!title || !price) {
      setError("Por favor completa todos los campos");
      return;
    }

    setLoading(true);
    setError("");

    try {
      console.log("📤 Creando producto en backend...");
      
      // Crear producto con datos del formulario
      const nuevoProducto = {
        nombre: title,
        precio: parseFloat(price),
        rating: parseFloat(rating) || 0,
        descripcion: "Producto agregado desde el frontend",
        categoria: "Otros",
        stock: 50,
        imagen: `https://via.placeholder.com/300?text=${title}`,
        gradoAlcohol: 0,
        volumen: "750ml",
        marca: "Marca",
      };
      
      // Enviar al backend
      const response = await productosAPI.crear(nuevoProducto);
      
      console.log("✅ Producto creado:", response);

      // Crear producto transformado para el estado local
      const productoFormato = {
        id: response.producto?._id || response._id,
        title: response.producto?.nombre || title,
        price: response.producto?.precio || price,
        rating: response.producto?.rating || rating,
        imageUrl: response.producto?.imagen || `https://via.placeholder.com/300?text=${title}`,
      };

      // Agregar al estado global
      dispatch({ type: "ADD_PRODUCT", product: productoFormato });

      setProgress(100);
      setLoading(false);
      
      alert("✅ ¡Producto agregado exitosamente!");
      
      // Limpiar formulario
      setTitle("");
      setPrice();
      setRating();
      setImage(null);
      setProgress(0);
      
      // Redirigir a home
      history.push("/");
    } catch (err) {
      console.error("❌ Error creando producto:", err);
      setError(err.message || "Error al crear el producto");
      setLoading(false);
    }
  };

  return (
    <div className="addProduct">
      <Container>
        <Grid centered columns={3} doubling stackable>
          {user ? (
            <Grid.Column>
              <h2>Agregar Producto</h2>
              
              {error && <Message negative>{error}</Message>}

              <Card>
                <Form className="addProduct__form">
                  <Form.Field required>
                    <label>Título del producto</label>
                    <input
                      placeholder="ej: Cerveza Premium"
                      type="text"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      disabled={loading}
                    />
                  </Form.Field>
                  <Form.Field required>
                    <label>Precio</label>
                    <input
                      placeholder="ej: 2500"
                      type="number"
                      value={price}
                      onChange={(event) => setPrice(event.target.value)}
                      disabled={loading}
                    />
                  </Form.Field>
                  <Form.Field required>
                    <label>Rating</label>
                    <input
                      placeholder="ej: 4.5"
                      type="number"
                      step="0.1"
                      max="5"
                      value={rating}
                      onChange={(event) => setRating(event.target.value)}
                      disabled={loading}
                    />
                  </Form.Field>
                  <Form.Field required>
                    <label>Imagen</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleChange}
                      disabled={loading}
                    />
                    {progress > 0 && <Progress percent={progress} indicating size="tiny" />}
                  </Form.Field>
                  <Button 
                    color="green" 
                    type="submit" 
                    onClick={handleUpload}
                    loading={loading}
                    disabled={loading}
                  >
                    {loading ? "Cargando..." : "Crear Producto"}
                  </Button>
                </Form>
              </Card>
            </Grid.Column>
          ) : (
            <div className="addProduct__warningMessage">
              <Message warning>
                <Message.Header>
                  ¡Debes iniciar sesión para agregar productos!
                </Message.Header>
                <p>Solo los administradores pueden agregar nuevos productos.</p>
                <Link to="/login">
                  <Button color="blue">Ir a Login</Button>
                </Link>
              </Message>
            </div>
          )}
        </Grid>
      </Container>
    </div>
  );
}

export default AddProduct;
