// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear el cuerpo de las solicitudes en formato JSON
app.use(express.json());

// Datos de ejemplo
let items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' }
];

// Ruta: Obtener todos los items
app.get('/api/items', (req, res) => {
    res.json(items);
});

// Ruta: Obtener un item por ID
app.get('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const item = items.find(i => i.id === itemId);
    if (!item) return res.status(404).send('Item no encontrado.');
    res.json(item);
});

// Ruta: Agregar un nuevo item
app.post('/api/items', (req, res) => {
    const newItem = {
        id: items.length + 1,
        name: req.body.name
    };
    items.push(newItem);
    res.status(201).json(newItem);
});

// Ruta: Actualizar un item
app.put('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const item = items.find(i => i.id === itemId);
    if (!item) return res.status(404).send('Item no encontrado.');

    item.name = req.body.name;
    res.json(item);
});

// Ruta: Eliminar un item
app.delete('/api/items/:id', (req, res) => {
    const itemId = parseInt(req.params.id);
    const itemIndex = items.findIndex(i => i.id === itemId);
    if (itemIndex === -1) return res.status(404).send('Item no encontrado.');

    items.splice(itemIndex, 1);
    res.status(204).send();
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});