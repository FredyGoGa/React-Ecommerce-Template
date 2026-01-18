// Datos MOCK para desarrollo sin MongoDB
const mockData = {
  productos: [
    {
      _id: "1",
      nombre: "Cerveza Premium Quilmes 750ml",
      descripcion: "Cerveza lager argentina de alta calidad",
      categoria: "Cervezas",
      precio: 2500,
      stock: 50,
      imagen: "https://via.placeholder.com/300?text=Quilmes",
      gradoAlcohol: 4.9,
      volumen: "750ml",
      marca: "Quilmes",
      rating: 4.2,
      activo: true
    },
    {
      _id: "2",
      nombre: "Cerveza Artesanal IPA 500ml",
      descripcion: "IPA Artesanal con notas cítricas",
      categoria: "Cervezas",
      precio: 3200,
      stock: 35,
      imagen: "https://via.placeholder.com/300?text=IPA",
      gradoAlcohol: 6.5,
      volumen: "500ml",
      marca: "Artesanal",
      rating: 4.5,
      activo: true
    },
    {
      _id: "3",
      nombre: "Vino Tinto Malbec 750ml",
      descripcion: "Vino tinto de excelente calidad, variedad Malbec",
      categoria: "Vinos",
      precio: 5500,
      stock: 45,
      imagen: "https://via.placeholder.com/300?text=Malbec",
      gradoAlcohol: 13.5,
      volumen: "750ml",
      marca: "Bodega Premium",
      rating: 4.7,
      activo: true
    },
    {
      _id: "4",
      nombre: "Vodka Premium 750ml",
      descripcion: "Vodka destilado 5 veces, sabor suave",
      categoria: "Destilados",
      precio: 6800,
      stock: 30,
      imagen: "https://via.placeholder.com/300?text=Vodka",
      gradoAlcohol: 40,
      volumen: "750ml",
      marca: "Premium Vodka",
      rating: 4.4,
      activo: true
    },
    {
      _id: "5",
      nombre: "Ron Blanco 750ml",
      descripcion: "Ron blanco cubano auténtico",
      categoria: "Destilados",
      precio: 7200,
      stock: 25,
      imagen: "https://via.placeholder.com/300?text=Ron",
      gradoAlcohol: 37.5,
      volumen: "750ml",
      marca: "Ron Cubano",
      rating: 4.3,
      activo: true
    },
    {
      _id: "6",
      nombre: "Whiskey Escocés 700ml",
      descripcion: "Whiskey single malt de 12 años",
      categoria: "Destilados",
      precio: 12000,
      stock: 15,
      imagen: "https://via.placeholder.com/300?text=Whiskey",
      gradoAlcohol: 43,
      volumen: "700ml",
      marca: "Glenmorangie",
      rating: 4.8,
      activo: true
    },
    {
      _id: "7",
      nombre: "Licor de Café 500ml",
      descripcion: "Licor cremoso con sabor intenso a café",
      categoria: "Licores",
      precio: 4500,
      stock: 40,
      imagen: "https://via.placeholder.com/300?text=Licor+Cafe",
      gradoAlcohol: 20,
      volumen: "500ml",
      marca: "Licor Premium",
      rating: 4.1,
      activo: true
    },
    {
      _id: "8",
      nombre: "Refresco de Cola 2L",
      descripcion: "Refresco sabor cola carbonatado",
      categoria: "Mixers",
      precio: 1200,
      stock: 100,
      imagen: "https://via.placeholder.com/300?text=Cola",
      gradoAlcohol: 0,
      volumen: "2L",
      marca: "Cola Premium",
      rating: 4.0,
      activo: true
    },
    {
      _id: "9",
      nombre: "Agua Tónica 1L",
      descripcion: "Agua tónica para cócteles",
      categoria: "Mixers",
      precio: 800,
      stock: 80,
      imagen: "https://via.placeholder.com/300?text=Tonica",
      gradoAlcohol: 0,
      volumen: "1L",
      marca: "Tónica Premium",
      rating: 3.9,
      activo: true
    },
  ],
  usuarios: [
    {
      _id: "admin1",
      nombre: "Admin",
      email: "admin@licoreria.com",
      password: "$2b$10$L9yCbVPRc2bWV4B4eCRHm.yHEU3k.qJQ6q0Q4Q0Q0Q0Q0Q0Q0Q", // admin123456 hasheado
      rol: "admin",
      activo: true
    },
    {
      _id: "user1",
      nombre: "Usuario Demo",
      email: "user@example.com",
      password: "$2b$10$L9yCbVPRc2bWV4B4eCRHm.yHEU3k.qJQ6q0Q4Q0Q0Q0Q0Q0Q0Q", // password123 hasheado
      rol: "usuario",
      activo: true
    }
  ],
  pedidos: [],
  pagos: []
};

module.exports = mockData;
