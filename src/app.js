// src/app.js
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/task.routes');

const app = express();

// Middlewares
app.use(cors()); // Permite la comunicación entre dominios
app.use(express.json()); // Permite al servidor entender JSON

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.send('Bienvenido a la API de Gestor de Tareas!');
});

// Rutas de la API
app.use('/api/tareas', taskRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});