# Ejemplo de API con NodeJS y ExpressJS

## Módulo de programación orientada a objetos

### Paso 1
Instala los módulos con:
<code> npm install </code>

En caso de que quieras iniciar de cero una app, escribe en consola:

<code> npm init -y </code>

Esto va generar un archivo package.json que incluye toda la info de tu nueva app en NodeJS

### Paso 2
Ejecuta el script server.js escribiendo en consola:

<code> node server.js </code>

### Paso 3
Probar la API, vamos a hacer varios requests. Ingresa en tu navegador la URL para hacer el request
Obtener todos los items:

GET http://localhost:3000/api/items

Obtener un item por ID:

GET http://localhost:3000/api/items/1
Agregar un nuevo item:

Puedes usar Postman para seguir probando los métodos POST y PUT o bien puedes usar la consola usando curl en linux o invoke en windows
POST http://localhost:3000/api/items
Content-Type: application/json

{
    "name": "Item 3"
}
Actualizar un item:

PUT http://localhost:3000/api/items/1
Content-Type: application/json

{
    "name": "Item 1 actualizado"
}
Eliminar un item:

DELETE http://localhost:3000/api/items/1
