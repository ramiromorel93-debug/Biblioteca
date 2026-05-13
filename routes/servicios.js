// Importamos Express para poder crear las rutas (endpoints) de nuestra API.
const express = require('express');
// Importamos el módulo 'fs' (File System) con soporte para promesas, lo que nos permite leer archivos de forma asíncrona.
const fs = require('fs').promises;
// Importamos 'path' para poder manejar y construir rutas de archivos y directorios fácilmente.
const path = require('path');
// Creamos un nuevo 'router' (enrutador) que nos permite agrupar las rutas relacionadas con "servicios".
const router = express.Router();

// Ruta GET '/' (que en realidad será '/servicios/' porque así se definió en app.js)
// Esta ruta se usa para obtener todos los servicios.
router.get('/', async (req, res) => {
  try {
    // path.join une el directorio actual (__dirname) con la ruta hacia nuestro archivo JSON con los datos.
    const filePath = path.join(__dirname, '../data/servicios.json');
    // Leemos el contenido del archivo JSON de manera asíncrona (esperando con 'await' a que termine de leerse).
    const data = await fs.readFile(filePath, 'utf-8');
    // Convertimos (parseamos) el texto JSON leído a un objeto/array real de JavaScript.
    const servicios = JSON.parse(data);
    
    console.log('GET /servicios ejecutado');
    // Enviamos la lista de servicios al cliente (frontend) en formato JSON.
    res.json(servicios);
  } catch (error) {
    // Si hay algún error leyendo el archivo o parseando el JSON, lo mostramos en consola...
    console.log(error);
    // ...y devolvemos un código de estado 500 (Error interno del servidor) al cliente.
    res.status(500).json({ error: 'Error al obtener los servicios' });
  }
});

// Ruta GET '/:id' (será '/servicios/:id')
// Esta ruta se usa para buscar un único servicio por su ID.
router.get('/:id', async (req, res) => {
  try {
    // Validación: Verificar que el ID sea un número válido
    const servicioId = parseInt(req.params.id);
    if (isNaN(servicioId)) {
      return res.status(400).json({ error: 'El ID del servicio debe ser un número válido' });
    }

    // Repetimos el proceso de leer el archivo de datos JSON.
    const filePath = path.join(__dirname, '../data/servicios.json');
    const data = await fs.readFile(filePath, 'utf-8');
    const servicios = JSON.parse(data);
    
    // Buscamos dentro del array de servicios aquél cuyo 'id' coincida con el id validado.
    const servicio = servicios.find(s => s.id === servicioId);
    
    // Si no encontramos ningún servicio con ese ID, devolvemos un código de error 404 (No Encontrado).
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio no encontrado' });
    }
    
    console.log(`GET /servicios/${req.params.id} ejecutado`);
    // Si lo encontramos, devolvemos el objeto del servicio encontrado.
    res.json(servicio);
  } catch (error) {
    // Manejo de errores en caso de que falle la lectura o búsqueda.
    console.log(error);
    res.status(500).json({ error: 'Error al obtener el servicio' });
  }
});

// Exportamos este router para que pueda ser utilizado en app.js.
module.exports = router;