// Importamos Express para el manejo de rutas.
const express = require('express');
// Importamos fs.promises para la lectura asíncrona de archivos.
const fs = require('fs').promises;
// Importamos path para manejar correctamente las rutas de los archivos.
const path = require('path');
// Inicializamos el enrutador de usuarios.
const router = express.Router();

// Ruta GET '/:id' para obtener el perfil de un usuario específico por su ID.
router.get('/:id', async (req, res) => {
  try {
    // Validación: Verificar que el ID sea un número válido
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ error: 'El ID del usuario debe ser un número válido' });
    }

    // Definimos la ruta al archivo JSON que contiene la información de los usuarios.
    const filePath = path.join(__dirname, '../data/usuarios.json');
    // Leemos el archivo y parseamos el JSON a un objeto JavaScript.
    const data = await fs.readFile(filePath, 'utf-8');
    const usuarios = JSON.parse(data);
    
    // Buscamos al usuario que coincida con el ID validado.
    const usuario = usuarios.find(u => u.id === userId);
    
    // Si el usuario no existe, devolvemos un error 404 (No Encontrado).
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    console.log(`GET /perfil/${req.params.id} ejecutado`);
    // Devolvemos los datos del usuario encontrado en formato JSON.
    res.json(usuario);
  } catch (error) {
    // Capturamos cualquier error y devolvemos un estado 500.
    console.log(error);
    res.status(500).json({ error: 'Error al obtener el perfil' });
  }
});

// Ruta POST '/login' para iniciar sesión con un usuario.
router.post('/login', async (req, res) => {
  try {
    // Obtenemos el email y el password enviados en el cuerpo (body) de la petición.
    const { email, password } = req.body;
    
    // Validación 1: Verificar que se hayan enviado ambos campos
    if (!email || !password) {
      return res.status(400).json({ error: 'El email y el password son campos obligatorios' });
    }

    // Validación 2: Verificar formato básico de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'El formato del email proporcionado no es válido' });
    }
    // Leemos el archivo JSON de usuarios.
    const filePath = path.join(__dirname, '../data/usuarios.json');
    const data = await fs.readFile(filePath, 'utf-8');
    const usuarios = JSON.parse(data);
    
    // Verificamos si existe un usuario con el mismo email y contraseña.
    const usuario = usuarios.find(u => u.mail === email && u.password === password);
    
    // Si no coincide la contraseña o no existe el email, devolvemos un error 401 (No Autorizado).
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }
    
    console.log(`POST /login ejecutado - usuario: ${usuario.nombre}`);
    // Si el login es exitoso, devolvemos algunos datos del usuario (id y nombre).
    // NOTA: Es una buena práctica no devolver la contraseña en la respuesta.
    res.json({ id: usuario.id, nombre: usuario.nombre });
  } catch (error) {
    // Manejo de errores genérico en caso de fallos del servidor.
    console.log(error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Exportamos el enrutador para ser utilizado en app.js (bajo las rutas /perfil y /login).
module.exports = router;