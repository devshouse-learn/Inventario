const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());            // Permite leer la API desde el frontend
app.use(express.json());    // Permite recibir JSON en peticiones POST

const DATA_FILE = path.join(__dirname, "productos.json");

// Cargar productos desde archivo
function cargarProductos() {
  if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  }
  return [];
}

// Guardar productos en archivo
function guardarProductos(productos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(productos, null, 2));
}

let productos = cargarProductos();

// 🔹 Obtener todos los productos
app.get("/api/productos", (req, res) => {
  res.json(productos);
});

// 🔹 Agregar un producto
app.post("/api/productos", (req, res) => {
  const nuevo = req.body;           // Debe venir como JSON
  nuevo.id = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;  // Asignar ID automático
  productos.push(nuevo);
  guardarProductos(productos);
  res.json({ mensaje: "Producto agregado", producto: nuevo });
});

// 🔹 Obtener productos por categoría
app.get("/api/productos/categoria/:categoria", (req, res) => {
  const categoria = req.params.categoria;
  const filtrados = productos.filter(p => p.categoria === categoria);
  res.json(filtrados);
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
