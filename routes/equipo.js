// Importamos Express para utilizar su sistema de enrutamiento.
const express = require('express');
// Importamos 'fs' (File System) con promesas para leer archivos de forma asíncrona.
const fs = require('fs').promises;
// Importamos 'path' para resolver las rutas de los archivos de manera segura.
const path = require('path');
// Creamos el enrutador específico para el equipo.
const router = express.Router();

// Definimos la ruta GET '/' para obtener la lista del equipo (ej: entrenadores).
router.get('/', async (req, res) => {
  try {
    // Construimos la ruta absoluta hacia el archivo 'equipo.json'.
    const filePath = path.join(__dirname, '../data/equipo.json');
    // Leemos el contenido del archivo JSON.
    const data = await fs.readFile(filePath, 'utf-8');
    // Transformamos el texto JSON en un objeto/array de JavaScript.
    const equipo = JSON.parse(data);
    
    console.log('GET /equipo ejecutado');
    // Respondemos a la petición enviando los datos del equipo al cliente.
    res.json(equipo);
  } catch (error) {
    // En caso de error (por ejemplo, archivo no encontrado), lo registramos en consola.
    console.log(error);
    // Y devolvemos un estado 500 informando que hubo un problema.
    res.status(500).json({ error: 'Error al obtener el equipo' });
  }
});

// Exportamos el enrutador para usarlo en la aplicación principal (app.js).
module.exports = router;