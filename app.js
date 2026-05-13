// Importamos el framework Express, que nos permite crear nuestro servidor web y la API de forma sencilla.
const express = require('express');
// Importamos CORS, que permite que nuestra API sea accedida desde otros dominios (ej: nuestro frontend).
const cors = require('cors');
// Cargamos las variables de entorno desde el archivo .env (para ocultar información sensible como contraseñas).
require('dotenv').config();

// Importamos los 'routers' (rutas) que manejan las distintas partes de nuestra API.
const serviciosRouter = require('./routes/servicios');
const equipoRouter = require('./routes/equipo');
const usuariosRouter = require('./routes/usuarios');

// Inicializamos la aplicación de Express.
const app = express();

// Usamos CORS para permitir peticiones desde cualquier origen (útil cuando frontend y backend están separados).
app.use(cors());
// Configuramos Express para que pueda entender los datos que le llegan en formato JSON en el 'body' de las peticiones.
app.use(express.json());

// Definimos las rutas principales de nuestra aplicación y les asignamos su router correspondiente.
// Por ejemplo, cualquier petición que empiece con '/servicios' será manejada por serviciosRouter.
app.use('/servicios', serviciosRouter);
app.use('/equipo', equipoRouter);
app.use('/perfil', usuariosRouter);
app.use('/login', usuariosRouter);

// Ruta de prueba en la raíz ('/') para verificar que el servidor está levantado y funcionando.
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Helenic Works funcionando correctamente' });
});

// Exportamos la app para poder usarla en otro archivo (normalmente donde se inicia el servidor, ej: server.js o bin/www).
module.exports = app;