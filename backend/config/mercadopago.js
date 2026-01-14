const mercadopago = require('mercadopago');

const initMercadoPago = () => {
  mercadopago.configurations.setAccessToken(process.env.MERCADOPAGO_ACCESS_TOKEN);
  console.log('✅ MercadoPago configurado');
};

module.exports = { mercadopago, initMercadoPago };
