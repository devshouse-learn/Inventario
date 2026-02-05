const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Datos en memoria (para iniciar rápido)
let products = [];
let categories = [];
let users = [{ id: 1, username: 'admin', password: 'admin', role: 'admin' }];

// Helpers
function findProduct(id) { return products.find(p => p.id === id); }

// Rutas públicas
app.get('/api/ping', (req, res) => res.json({ ok: true, time: Date.now() }));

// Productos
app.get('/api/products', (req, res) => res.json(products));
app.get('/api/products/:id', (req, res) => {
  const p = findProduct(req.params.id);
  if(!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});
app.post('/api/products', (req, res) => {
  const { name, sku, stock=0, category=null } = req.body;
  const newP = { id: uuidv4(), name, sku, stock, category };
  products.push(newP);
  res.status(201).json(newP);
});
app.put('/api/products/:id', (req, res) => {
  const p = findProduct(req.params.id);
  if(!p) return res.status(404).json({ error: 'Not found' });
  Object.assign(p, req.body);
  res.json(p);
});
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(x => x.id !== req.params.id);
  res.json({ ok: true });
});

// Categorías
app.get('/api/categories', (req, res) => res.json(categories));
app.post('/api/categories', (req, res) => {
  const { name } = req.body;
  const c = { id: uuidv4(), name };
  categories.push(c);
  res.status(201).json(c);
});

// Usuarios (demo simple)
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const u = users.find(x => x.username === username && x.password === password);
  if (!u) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ token: 'demo-token', user: { id: u.id, username: u.username, role: u.role } });
});

// Serve frontend static
app.use('/', express.static(__dirname + '/../frontend'));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log('Backend running on port', port));
