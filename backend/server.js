const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const app = express();
app.use(bodyParser.json());

// In-memory database
let items = [];
let idCounter = 1;

// Swagger setup
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Lost & Found API',
      version: '1.0.0',
      description: 'API for managing lost and found items',
    },
  },
  apis: ['./backend/server.js'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Get all items
 */
app.get('/items', (req, res) => {
  res.json(items);
});

/**
 * @swagger
 * /items:
 *   post:
 *     summary: Add a new item
 */
app.post('/items', (req, res) => {
  const newItem = { id: idCounter++, ...req.body };
  items.push(newItem);
  res.status(201).json(newItem);
});

/**
 * @swagger
 * /items/{id}:
 *   get:
 *     summary: Get an item by ID
 */
app.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
});

/**
 * @swagger
 * /items/{id}:
 *   put:
 *     summary: Update an item by ID
 */
app.put('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  items[index] = { ...items[index], ...req.body };
  res.json(items[index]);
});

/**
 * @swagger
 * /items/{id}:
 *   delete:
 *     summary: Delete an item by ID
 */
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  const deleted = items.splice(index, 1);
  res.json(deleted[0]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
