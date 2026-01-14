const productos = [
  // CERVEZAS
  {
    nombre: "Cerveza Premium Quilmes 750ml",
    descripcion: "Cerveza lager argentina de alta calidad",
    categoria: "Cervezas",
    precio: 2500,
    stock: 50,
    imagen: "cerveza-quilmes.jpg",
    gradoAlcohol: 4.9,
    volumen: "750ml",
    marca: "Quilmes",
    rating: 4.2
  },
  {
    nombre: "Cerveza Artesanal IPA 500ml",
    descripcion: "IPA Artesanal con notas cítricas",
    categoria: "Cervezas",
    precio: 3200,
    stock: 35,
    imagen: "cerveza-ipa.jpg",
    gradoAlcohol: 6.5,
    volumen: "500ml",
    marca: "Artesanal",
    rating: 4.5
  },
  {
    nombre: "Cerveza Stout Negra 473ml",
    descripcion: "Cerveza negra tipo Stout con sabor intenso",
    categoria: "Cervezas",
    precio: 2800,
    stock: 28,
    imagen: "cerveza-stout.jpg",
    gradoAlcohol: 5.8,
    volumen: "473ml",
    marca: "Stout Local",
    rating: 4.3
  },
  
  // VINOS
  {
    nombre: "Vino Tinto Malbec 750ml",
    descripcion: "Vino Malbec argentino de la región de Mendoza",
    categoria: "Vinos",
    precio: 8500,
    stock: 25,
    imagen: "vino-malbec.jpg",
    gradoAlcohol: 13.5,
    volumen: "750ml",
    marca: "Mendoza Premium",
    rating: 4.6
  },
  {
    nombre: "Vino Blanco Sauvignon Blanc 750ml",
    descripcion: "Vino blanco fresco y aromático",
    categoria: "Vinos",
    precio: 7200,
    stock: 30,
    imagen: "vino-blanco.jpg",
    gradoAlcohol: 12.5,
    volumen: "750ml",
    marca: "Cosecha Blanca",
    rating: 4.4
  },
  {
    nombre: "Vino Rosado Cabernet 750ml",
    descripcion: "Vino rosado equilibrado y refrescante",
    categoria: "Vinos",
    precio: 6500,
    stock: 20,
    imagen: "vino-rosado.jpg",
    gradoAlcohol: 12,
    volumen: "750ml",
    marca: "Bodega Rosada",
    rating: 4.1
  },
  
  // DESTILADOS
  {
    nombre: "Whisky Premium Escocés 750ml",
    descripcion: "Whisky single malt escocés envejecido 12 años",
    categoria: "Destilados",
    precio: 45000,
    stock: 15,
    imagen: "whisky.jpg",
    gradoAlcohol: 40,
    volumen: "750ml",
    marca: "Highland Whisky",
    rating: 4.7
  },
  {
    nombre: "Vodka Premium 1L",
    descripcion: "Vodka puro destilado múltiples veces",
    categoria: "Destilados",
    precio: 12000,
    stock: 20,
    imagen: "vodka.jpg",
    gradoAlcohol: 40,
    volumen: "1L",
    marca: "Vodka International",
    rating: 4.3
  },
  {
    nombre: "Ron Oscuro Añejo 750ml",
    descripcion: "Ron oscuro envejecido con notas de madera",
    categoria: "Destilados",
    precio: 18000,
    stock: 18,
    imagen: "ron.jpg",
    gradoAlcohol: 38,
    volumen: "750ml",
    marca: "Ron Caribeño",
    rating: 4.4
  },
  {
    nombre: "Tequila 100% Agave 750ml",
    descripcion: "Tequila blanco puro de agave azul",
    categoria: "Destilados",
    precio: 15000,
    stock: 22,
    imagen: "tequila.jpg",
    gradoAlcohol: 40,
    volumen: "750ml",
    marca: "Tequila Mexico",
    rating: 4.2
  },
  
  // ESPIRITUOSAS
  {
    nombre: "Ginebra Premium 700ml",
    descripcion: "Ginebra artesanal con junípero belga",
    categoria: "Espirituosas",
    precio: 28000,
    stock: 12,
    imagen: "ginebra.jpg",
    gradoAlcohol: 42,
    volumen: "700ml",
    marca: "Ginebra Artesanal",
    rating: 4.5
  },
  {
    nombre: "Licor de Frutas Rojas 500ml",
    descripcion: "Licor casero de frutas rojas frescas",
    categoria: "Licores",
    precio: 15000,
    stock: 22,
    imagen: "licor-frutas.jpg",
    gradoAlcohol: 20,
    volumen: "500ml",
    marca: "Licores Caseros",
    rating: 4.0
  },
  {
    nombre: "Vermouth Rojo 750ml",
    descripcion: "Vermouth italiano con hierbas aromáticas",
    categoria: "Espirituosas",
    precio: 11000,
    stock: 16,
    imagen: "vermouth.jpg",
    gradoAlcohol: 15,
    volumen: "750ml",
    marca: "Vermouth Italia",
    rating: 4.2
  },
  
  // BEBIDAS MIXERS
  {
    nombre: "Agua Tónica Premium 750ml",
    descripcion: "Agua tónica con quinina natural",
    categoria: "Mixers",
    precio: 800,
    stock: 100,
    imagen: "agua-tonica.jpg",
    gradoAlcohol: 0,
    volumen: "750ml",
    marca: "Tonic Water",
    rating: 3.9
  },
  {
    nombre: "Gaseosa Cola 2L",
    descripcion: "Bebida gaseosa cola refrescante",
    categoria: "Refrescos",
    precio: 1500,
    stock: 80,
    imagen: "gaseosa-cola.jpg",
    gradoAlcohol: 0,
    volumen: "2L",
    marca: "Cola Premium",
    rating: 3.8
  },
  {
    nombre: "Jugo Naranja Natural 1L",
    descripcion: "Jugo de naranja 100% natural",
    categoria: "Refrescos",
    precio: 1200,
    stock: 60,
    imagen: "jugo-naranja.jpg",
    gradoAlcohol: 0,
    volumen: "1L",
    marca: "Jugo Natural",
    rating: 4.1
  },
  {
    nombre: "Refresco Limón 500ml",
    descripcion: "Refresco con sabor a limón refrescante",
    categoria: "Refrescos",
    precio: 700,
    stock: 90,
    imagen: "refresco-limon.jpg",
    gradoAlcohol: 0,
    volumen: "500ml",
    marca: "Refresco Tropical",
    rating: 3.7
  }
];

module.exports = productos;
