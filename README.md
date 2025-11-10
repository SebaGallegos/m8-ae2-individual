# Tarea m8-ae2-individual

## Contexto

El propósito de esta actividad es que el/la estudiante entienda, construya y experimente con un servidor REST básico utilizando Express, manejando distintos tipos de peticiones HTTP, parámetros y respuestas con códigos personalizados.

## Instrucciones

1. Clona el repositorio.
2. instala las dependencias con `npm install`, primero asegúrate de tener Node.js instalado.
3. Ejecuta el servidor con `npm run dev`.

Utiliza Insomnia o Postman para probar las distintas rutas y funcionalidades del servidor, siguiendo los ejemplos detallados a continuación.

## Ejemplos de uso

### PARTE 1: Rutas básicas HTTP

#### POST /usuario
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com"
}
```

#### PUT /usuario/5
```json
{
  "nombre": "Juan Actualizado",
  "email": "juan.nuevo@example.com"
}
```

---

### PARTE 2: Parámetros y JSON

#### POST /registro
```json
{
  "nombre": "María García",
  "email": "maria@example.com",
  "edad": 25,
  "ciudad": "Santiago"
}
```

---

### PARTE 3: Códigos de respuesta

#### POST /crear-recurso
```json
{
  "titulo": "Mi Recurso",
  "contenido": "Contenido del recurso"
}
```

#### POST /validar
```json
{
  "campo1": "valor 1",
  "campo2": "valor 2"
}
```

#### POST /operacion/crear
```json
{
  "datos": {
    "titulo": "Nuevo item",
    "precio": 29.99
  }
}
```