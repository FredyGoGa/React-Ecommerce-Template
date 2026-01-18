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


function AddProduct() {
  const history = useHistory();
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState();
  const [rating, setRating] = useState();
  const [progress, setProgress] = useState(0);
  const [{ user }, dispatch] = useStateValue();

  const handleChange = (event) => {
    if (event.target.files[0]) {
      setImage(event.target.files[0]);
    }
  };

  const handleUpload = () => {
    // Validar que la imagen fue seleccionada
    if (!image) {
      alert("Por favor selecciona una imagen");
      return;
    }

    if (!title || !price) {
      alert("Por favor completa todos los campos");
      return;
    }

    // Mock upload - Simular carga exitosa sin Firebase Storage
    console.log("📤 Subiendo producto (Mock):", { title, price, rating, image: image.name });
    
    setTimeout(() => {
      // Crear producto con ID único
      const newProduct = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        price: parseFloat(price),
        rating: parseFloat(rating) || 0,
        imageUrl: "https://via.placeholder.com/200?text=" + title, // Imagen placeholder
      };
      
      // Guardar en estado global
      dispatch({ type: "ADD_PRODUCT", product: newProduct });
      
      alert("✅ ¡Producto agregado exitosamente!");
      setProgress(0);
      setTitle("");
      setPrice();
      setRating();
      setImage(null);
      history.push("/");
    }, 1000);
  };

  return (
    <div className="addProduct">
      <Container>
        <Grid centered columns={3} doubling stackable>
          {user ? (
            <Grid.Column>
              <h2>Add Product</h2>
              <Card>
                <Form className="addProduct__form">
                  <Form.Field required>
                    <label>Product title</label>
                    <input
                      placeholder="product title"
                      type="text"
                      onChange={(event) => setTitle(event.target.value)}
                    />
                  </Form.Field>
                  <Form.Field required>
                    <label>Product Price</label>
                    <input
                      placeholder="product price"
                      type="number"
                      onChange={(event) => setPrice(event.target.value)}
                    />
                  </Form.Field>
                  <Form.Field required>
                    <label>Product Rating</label>
                    <input
                      placeholder="product rating"
                      type="number"
                      onChange={(event) => setRating(event.target.value)}
                    />
                  </Form.Field>
                  <Form.Field required>
                    <input
                      placeholder="Last Name"
                      type="file"
                      onChange={handleChange}
                    />
                    <Progress percent={progress} indicating size="tiny" />
                  </Form.Field>
                  <Button color="green" type="submit" onClick={handleUpload}>
                    Upload
                  </Button>
                </Form>
              </Card>
            </Grid.Column>
          ) : (
            <div className="addProduct__warningMessage">
              <Message warning>
                <Message.Header>
                  You must sign in to upload a product!
                </Message.Header>
                <p>
                  Please visit <Link to="/login">sigin page</Link>, then try
                  again.
                </p>
              </Message>
            </div>
          )}
        </Grid>
      </Container>
    </div>
  );
}

export default AddProduct;
