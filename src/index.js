const express = require('express');
const app = express();

const PORT = 3000;
const PUERTO_DISPLAY = process.env.PORT || 3000;
const AMBIENTE = process.env.AMBIENTE || 'sin definir';
const DB_NAME = process.env.DB_NAME || 'sin definir';
const PROJECT_NAME = process.env.PROJECT_NAME || 'sin definir';

app.get('/', (req, res) => {
  res.json({
    proyecto: PROJECT_NAME,
    ambiente: AMBIENTE,
    puerto: PUERTO_DISPLAY,
    base_de_datos: DB_NAME,
    mensaje: `API funcionando correctamente en ambiente ${AMBIENTE}`
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', ambiente: AMBIENTE });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PUERTO_DISPLAY} - Ambiente: ${AMBIENTE}`);
});