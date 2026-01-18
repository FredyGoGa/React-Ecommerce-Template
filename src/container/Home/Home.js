import React, { useState, useEffect } from "react";
import Product from "../../components/Product/Product";
import { Container, Grid, Segment, Dimmer, Loader, Message } from "semantic-ui-react";
import "./Home.css";
import { useStateValue } from "../../StateProvider/StateProvider";
import { productosAPI } from "../../services/api";

function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [{ products }, dispatch] = useStateValue();

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        setLoading(true);
        setError("");
        
        console.log("📡 Cargando productos del backend...");
        
        // Llamar al backend
        const datos = await productosAPI.obtenerTodos();
        
        console.log("✅ Respuesta del backend:", datos);

        // Transformar datos del backend al formato del frontend
        const productosFormato = (datos.productos || datos).map((p) => ({
          id: p._id || p.id,
          title: p.nombre,
          price: p.precio,
          rating: p.rating || 0,
          imageUrl: p.imagen || "https://via.placeholder.com/300?text=Producto",
          categoria: p.categoria,
          descripcion: p.descripcion,
          stock: p.stock,
          gradoAlcohol: p.gradoAlcohol,
          volumen: p.volumen,
          marca: p.marca,
        }));

        // Guardar en Redux
        dispatch({ type: "SET_PRODUCTS", products: productosFormato });
        
        setLoading(false);
      } catch (err) {
        console.error("❌ Error cargando productos:", err);
        setError("No se pudieron cargar los productos. ¿El backend está corriendo?");
        setLoading(false);
      }
    };

    cargarProductos();
  }, [dispatch]);

  return (
    <div className="home">
      {loading ? (
        <Segment className="home__segment">
          <Dimmer active inverted>
            <Loader size="large" className="home__loaderMessage">
              Cargando productos...
            </Loader>
          </Dimmer>
        </Segment>
      ) : error ? (
        <Container style={{ marginTop: "20px" }}>
          <Message negative>
            <Message.Header>⚠️ Error</Message.Header>
            <p>{error}</p>
            <p style={{ fontSize: "12px", marginTop: "10px" }}>
              Asegúrate de que el backend esté corriendo: <code>cd backend && npm run dev</code>
            </p>
          </Message>
        </Container>
      ) : (
        <Container>
          <Grid container columns={4} doubling stackable>
            {products && products.length > 0 ? (
              products.map((product) => {
                return (
                  <Grid.Column stretched key={product.id}>
                    <Product
                      id={product.id}
                      title={product.title}
                      price={product.price}
                      rating={product.rating}
                      imageUrl={product.imageUrl}
                    ></Product>
                  </Grid.Column>
                );
              })
            ) : (
              <Container style={{ textAlign: "center", padding: "50px" }}>
                <h3>📦 No hay productos disponibles</h3>
                <p>Intenta conectar el backend o recarga la página.</p>
              </Container>
            )}
          </Grid>
        </Container>
      )}
    </div>
  );
}

export default Home;
