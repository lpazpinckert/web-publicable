// Servidor para publicar en internet (requiere Node.js 18 o superior).
// Sirve la página (carpeta public/) y el endpoint GET /api/cotizacion.
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = 'https://api.dolarbluebolivia.click/v1/officialRate';
const COMPRA_AJUSTE = Number(process.env.COMPRA_AJUSTE || 1.0); // se resta al promedio blue de compra

app.get('/api/cotizacion', async (req, res) => {
  try {
    const r = await fetch(API_URL);
    if (!r.ok) throw new Error('La API respondió ' + r.status);
    const { data } = await r.json();
    const oficial = data && data.official && data.official.sell;
    const venta = data && data.blue && data.blue.sell;
    const compra = data && data.blue && data.blue.buy;
    if ([oficial, venta, compra].some((v) => typeof v !== 'number')) {
      throw new Error('Formato de respuesta inesperado');
    }
    res.set('Cache-Control', 'no-store');
    res.json({
      oficial,
      venta,
      compra: compra - COMPRA_AJUSTE,
      ultimaConsulta: new Date().toISOString(),
      fuente: 'dolarbluebolivia.click',
    });
  } catch (err) {
    res.status(502).json({ error: 'No se pudo obtener la cotización', detalle: err.message });
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => console.log('Servidor en el puerto ' + PORT));
