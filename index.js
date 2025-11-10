const express = require('express');

const app = express();
const PORT = 3000;

// Middleware para procesar JSON en el cuerpo de las peticiones
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== PARTE 1: Rutas básicas HTTP ====================

// GET /saludo -> Retorna un saludo en formato JSON
app.get('/saludo', (req, res) => {
  res.status(200).json({ 
    mensaje: '¡Hola, mundo!',
    metodo: 'GET'
  });
});

// POST /usuario -> Retorna un mensaje confirmando creación
app.post('/usuario', (req, res) => {
  // Validación simple del cuerpo de la petición
  const { nombre, email } = req.body;
  
  if (!nombre || !email) {
    return res.status(400).json({ 
      error: 'Datos incompletos',
      mensaje: 'Se requieren nombre y email'
    });
  }
  
  res.status(201).json({ 
    mensaje: 'Usuario creado exitosamente',
    datos: { nombre, email },
    id: Math.floor(Math.random() * 1000) // ID simulado
  });
});

// PUT /usuario/:id -> Retorna un mensaje de actualización con el id
app.put('/usuario/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, email } = req.body;
  
  // Validación del ID
  if (isNaN(id) || parseInt(id) <= 0) {
    return res.status(400).json({ 
      error: 'ID inválido',
      mensaje: 'El ID debe ser un número positivo'
    });
  }
  
  // Simulación de usuario no encontrado
  if (parseInt(id) > 100) {
    return res.status(404).json({ 
      error: 'Usuario no encontrado',
      mensaje: `No existe un usuario con el ID ${id}`
    });
  }
  
  res.status(200).json({
    mensaje: `Usuario ${id} actualizado exitosamente`,
    id: id,
    datosActualizados: { nombre, email }
  });
});

// DELETE /usuario/:id -> Retorna un mensaje de eliminación con el id
app.delete('/usuario/:id', (req, res) => {
  const { id } = req.params;
  
  // Validación del ID
  if (isNaN(id) || parseInt(id) <= 0) {
    return res.status(400).json({ 
      error: 'ID inválido',
      mensaje: 'El ID debe ser un número positivo'
    });
  }
  
  // Simulación de usuario no encontrado
  if (parseInt(id) > 100) {
    return res.status(404).json({ 
      error: 'Usuario no encontrado',
      mensaje: `No existe un usuario con el ID ${id}`
    });
  }
  
  res.status(200).json({ 
    mensaje: `Usuario ${id} eliminado exitosamente`,
    id: id
  });
});

// ==================== PARTE 2: Parámetros y JSON ====================

// Ruta con parámetros por URL (req.params)
app.get('/producto/:categoria/:id', (req, res) => {
  const { categoria, id } = req.params;
  
  res.status(200).json({ 
    mensaje: 'Parámetros recibidos por URL',
    parametros: {
      categoria,
      id
    }
  });
});

// Ruta con parámetros por query string (req.query)
app.get('/buscar', (req, res) => {
  const { termino, limite, orden } = req.query;
  
  if (!termino) {
    return res.status(400).json({ 
      error: 'Parámetro faltante',
      mensaje: 'Se requiere el parámetro "termino" en la query string'
    });
  }
  
  res.status(200).json({ 
    mensaje: 'Búsqueda realizada',
    queryParams: {
      termino,
      limite: limite || 10,
      orden: orden || 'asc'
    }
  });
});

// Ruta POST que procesa datos del cuerpo de la petición
app.post('/registro', (req, res) => {
  const { nombre, email, edad, ciudad } = req.body;
  
  // Validaciones
  if (!nombre || !email || !edad) {
    return res.status(400).json({ 
      error: 'Datos incompletos',
      mensaje: 'Se requieren nombre, email y edad'
    });
  }
  
  if (edad < 18) {
    return res.status(400).json({ 
      error: 'Validación fallida',
      mensaje: 'Debe ser mayor de 18 años'
    });
  }
  
  res.status(201).json({ 
    mensaje: 'Registro exitoso',
    datosRecibidos: { nombre, email, edad, ciudad }
  });
});

// ==================== PARTE 3: Códigos de respuesta y validaciones ====================

// Ruta con código 200 - Éxito
app.get('/status/ok', (req, res) => {
  res.status(200).json({ 
    codigo: 200,
    mensaje: 'Petición exitosa'
  });
});

// Ruta con código 201 - Creación exitosa
app.post('/crear-recurso', (req, res) => {
  const { titulo, contenido } = req.body;
  
  if (!titulo || !contenido) {
    return res.status(400).json({ 
      codigo: 400,
      error: 'Datos incompletos',
      mensaje: 'Se requieren titulo y contenido'
    });
  }
  
  res.status(201).json({ 
    codigo: 201,
    mensaje: 'Recurso creado exitosamente',
    recurso: { id: Date.now(), titulo, contenido }
  });
});

// Ruta con código 400 - Error de validación
app.post('/validar', (req, res) => {
  const { campo1, campo2 } = req.body;
  
  if (!campo1 || !campo2) {
    return res.status(400).json({ 
      codigo: 400,
      error: 'Error de validación',
      mensaje: 'Todos los campos son requeridos',
      camposFaltantes: [
        !campo1 ? 'campo1' : null,
        !campo2 ? 'campo2' : null
      ].filter(Boolean)
    });
  }
  
  res.status(200).json({ 
    codigo: 200,
    mensaje: 'Validación exitosa'
  });
});

// Ruta con código 404 - Recurso no encontrado
app.get('/recurso/:id', (req, res) => {
  const { id } = req.params;
  
  // Simulación: solo existen recursos con ID entre 1 y 10
  if (parseInt(id) < 1 || parseInt(id) > 10) {
    return res.status(404).json({ 
      codigo: 404,
      error: 'Recurso no encontrado',
      mensaje: `No se encontró el recurso con ID ${id}`
    });
  }
  
  res.status(200).json({ 
    codigo: 200,
    mensaje: 'Recurso encontrado',
    recurso: { id, nombre: `Recurso ${id}` }
  });
});

// Ruta con código 500 - Error de servidor simulado
app.get('/error-servidor', (req, res) => {
  // Simulación de error de servidor
  try {
    // Forzar un error
    throw new Error('Error simulado en el servidor');
  } catch (error) {
    res.status(500).json({ 
      codigo: 500,
      error: 'Error interno del servidor',
      mensaje: error.message
    });
  }
});

// Ruta combinada que demuestra múltiples códigos de respuesta
app.post('/operacion/:tipo', (req, res) => {
  const { tipo } = req.params;
  const { datos } = req.body;
  
  // Error de validación (400)
  if (!datos) {
    return res.status(400).json({ 
      codigo: 400,
      error: 'Datos no proporcionados'
    });
  }
  
  // Recurso no encontrado (404)
  if (!['crear', 'actualizar', 'eliminar'].includes(tipo)) {
    return res.status(404).json({ 
      codigo: 404,
      error: 'Operación no válida',
      mensaje: `La operación "${tipo}" no existe`
    });
  }
  
  // Éxito (200 o 201)
  if (tipo === 'crear') {
    return res.status(201).json({ 
      codigo: 201,
      mensaje: 'Recurso creado',
      datos
    });
  }
  
  res.status(200).json({ 
    codigo: 200,
    mensaje: `Operación ${tipo} realizada exitosamente`,
    datos
  });
});

// Ruta 404 para rutas no definidas
app.use((req, res) => {
  res.status(404).json({ 
    codigo: 404,
    error: 'Ruta no encontrada',
    mensaje: `La ruta ${req.method} ${req.path} no existe`
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
  console.log(`\n=== RUTAS DISPONIBLES ===\n`);
  console.log(`PARTE 1 - Rutas básicas HTTP:`);
  console.log(`  GET    http://localhost:${PORT}/saludo`);
  console.log(`  POST   http://localhost:${PORT}/usuario`);
  console.log(`  PUT    http://localhost:${PORT}/usuario/:id`);
  console.log(`  DELETE http://localhost:${PORT}/usuario/:id`);
  console.log(`\nPARTE 2 - Parámetros:`);
  console.log(`  GET    http://localhost:${PORT}/producto/:categoria/:id`);
  console.log(`  GET    http://localhost:${PORT}/buscar?termino=...`);
  console.log(`  POST   http://localhost:${PORT}/registro`);
  console.log(`\nPARTE 3 - Códigos de respuesta:`);
  console.log(`  GET    http://localhost:${PORT}/status/ok (200)`);
  console.log(`  POST   http://localhost:${PORT}/crear-recurso (201)`);
  console.log(`  POST   http://localhost:${PORT}/validar (400)`);
  console.log(`  GET    http://localhost:${PORT}/recurso/:id (404)`);
  console.log(`  GET    http://localhost:${PORT}/error-servidor (500)`);
  console.log(`  POST   http://localhost:${PORT}/operacion/:tipo (varios)`);
  console.log(`\n========================\n`);
})