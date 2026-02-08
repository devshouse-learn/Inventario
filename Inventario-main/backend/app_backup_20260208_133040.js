const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());            // Permite leer la API desde el frontend
app.use(express.json());    // Permite recibir JSON en peticiones POST

const DATA_FILE = path.join(__dirname, "productos.json");
const HISTORY_FILE = path.join(__dirname, "historial.json");
const PROVEEDORES_FILE = path.join(__dirname, "proveedores.json");
const PEDIDOS_FILE = path.join(__dirname, "pedidos.json");
const MOVIMIENTOS_FILE = path.join(__dirname, "movimientos.json");

// Cargar productos desde archivo
function cargarProductos() {
  if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  }
  return generarProductosIniciales();
}

// Guardar productos en archivo
function guardarProductos(productos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(productos, null, 2));
}

// Cargar proveedores
function cargarProveedores() {
  if (fs.existsSync(PROVEEDORES_FILE)) {
    const data = fs.readFileSync(PROVEEDORES_FILE, "utf-8");
    return JSON.parse(data);
  }
  return generarProveedoresIniciales();
}

// Guardar proveedores
function guardarProveedores(proveedores) {
  fs.writeFileSync(PROVEEDORES_FILE, JSON.stringify(proveedores, null, 2));
}

// Cargar pedidos
function cargarPedidos() {
  if (fs.existsSync(PEDIDOS_FILE)) {
    const data = fs.readFileSync(PEDIDOS_FILE, "utf-8");
    return JSON.parse(data);
  }
  return [];
}

// Guardar pedidos
function guardarPedidos(pedidos) {
  fs.writeFileSync(PEDIDOS_FILE, JSON.stringify(pedidos, null, 2));
}

// Cargar movimientos
function cargarMovimientos() {
  if (fs.existsSync(MOVIMIENTOS_FILE)) {
    const data = fs.readFileSync(MOVIMIENTOS_FILE, "utf-8");
    return JSON.parse(data);
  }
  return [];
}

// Guardar movimientos
function guardarMovimientos(movimientos) {
  fs.writeFileSync(MOVIMIENTOS_FILE, JSON.stringify(movimientos, null, 2));
}

// Cargar historial
function cargarHistorial() {
  if (fs.existsSync(HISTORY_FILE)) {
    const data = fs.readFileSync(HISTORY_FILE, "utf-8");
    return JSON.parse(data);
  }
  return [];
}

// Guardar historial
function guardarHistorial(historial) {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(historial, null, 2));
}

// Registrar actividad
function registrarActividad(accion) {
  let historial = cargarHistorial();
  historial.unshift({
    id: Date.now(),
    accion: accion,
    fecha: new Date().toLocaleString('es-ES')
  });
  historial = historial.slice(0, 100); // Mantener últimos 100
  guardarHistorial(historial);
}

// Registrar movimiento
function registrarMovimiento(tipo, descripcion, productoId = null, usuario = 'Sistema') {
  let movimientos = cargarMovimientos();
  movimientos.unshift({
    id: Date.now(),
    tipo: tipo,
    descripcion: descripcion,
    productoId: productoId,
    usuario: usuario,
    fecha: new Date().toLocaleString('es-ES')
  });
  movimientos = movimientos.slice(0, 100);
  guardarMovimientos(movimientos);
}

// Generar código de barras
function generarCodigoBarras() {
  const random = Math.floor(Math.random() * 1000000000000);
  return String(random).padStart(13, '0');
}

// Generar productos iniciales
function generarProductosIniciales() {
  const categorias = [
    'Electrónica', 'Accesorios', 'Oficina', 'Hogar', 'Deportes', 
    'Alimentos', 'Bebidas', 'Limpieza', 'Ferretería', 'Juguetes',
    'Salud y Belleza', 'Textil', 'Automotriz', 'Jardinería'
  ];
  const productos = [];
  
  const nombres = {
    'Electrónica': ['Laptop Dell', 'Mouse Logitech', 'Teclado Mecánico', 'Monitor LG', 'Auriculares Sony', 'Webcam HD', 'Tablet Samsung'],
    'Accesorios': ['Funda iPhone', 'Cargador USB-C', 'Cable HDMI', 'Adaptador', 'Power Bank', 'Soporte Celular', 'Protector Pantalla'],
    'Oficina': ['Cuaderno A4', 'Bolígrafo', 'Marcadores', 'Grapadora', 'Tijeras', 'Calculadora', 'Archivador'],
    'Hogar': ['Lámpara LED', 'Espejo', 'Reloj de Pared', 'Florero', 'Cojín', 'Marco Fotos', 'Cortina'],
    'Deportes': ['Pelota de Fútbol', 'Pesas 5kg', 'Cuerda Saltar', 'Colchoneta Yoga', 'Botella Deportiva', 'Banda Elástica', 'Guantes Gym'],
    'Alimentos': ['Arroz 1kg', 'Pasta 500g', 'Aceite de Oliva', 'Sal', 'Azúcar', 'Harina', 'Avena'],
    'Bebidas': ['Agua Mineral', 'Jugo Natural', 'Refresco Cola', 'Té Verde', 'Café Premium', 'Leche Entera', 'Energizante'],
    'Limpieza': ['Detergente', 'Cloro', 'Jabón Líquido', 'Esponjas', 'Toallas Papel', 'Desinfectante', 'Limpiavidrios'],
    'Ferretería': ['Martillo', 'Destornillador', 'Alicate', 'Cinta Métrica', 'Tornillos', 'Candado', 'Pegamento'],
    'Juguetes': ['Pelota Playa', 'Rompecabezas', 'Muñeca', 'Auto Control', 'Bloques Construcción', 'Peluche Oso', 'Puzzle 1000pz'],
    'Salud y Belleza': ['Shampoo', 'Jabón Tocador', 'Crema Hidratante', 'Desodorante', 'Cepillo Dental', 'Pasta Dental', 'Perfume'],
    'Textil': ['Toalla Baño', 'Sabanas Queen', 'Frazada', 'Almohada', 'Mantel', 'Paño Cocina', 'Alfombra'],
    'Automotriz': ['Aceite Motor', 'Líquido Frenos', 'Filtro Aire', 'Bujías', 'Batería 12V', 'Limpia Parabrisas', 'Cera Auto'],
    'Jardinería': ['Tierra Preparada', 'Fertilizante', 'Pala Jardín', 'Rastrillo', 'Manguera 20m', 'Tijera Podar', 'Maceta 30cm']
  };
  
  let id = 1;
  categorias.forEach(cat => {
    const productosEnCat = nombres[cat];
    for (let i = 0; i < productosEnCat.length; i++) {
      const nombreProducto = productosEnCat[i];
      productos.push({
        id: id++,
        nombre: nombreProducto,
        categoria: cat,
        precio: Math.floor((Math.random() * 50000 + 5000) * 5), // Precios en pesos colombianos
        stock: Math.floor(Math.random() * 100 + 10),
        stockMinimo: 10,
        codigoBarras: generarCodigoBarras(),
        lote: `L${Math.floor(Math.random() * 1000)}`,
        fechaVencimiento: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        proveedor: Math.floor(Math.random() * 5) + 1,
        ubicacion: `Estante ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}-${Math.floor(Math.random() * 10 + 1)}`,
        bodega: Math.floor(Math.random() * 3) + 1 // Asignar bodega aleatoria (1, 2 o 3)
      });
    }
  });
  
  return productos;
}

// Generar proveedores iniciales
function generarProveedoresIniciales() {
  return [
    {
      id: 1,
      nombre: 'TechnoWorld S.A.',
      rut: '76.123.456-7',
      contacto: 'Juan Pérez',
      telefono: '+56 9 8765 4321',
      email: 'ventas@technoworld.cl',
      direccion: 'Av. Tecnología 123, Santiago',
      categoria: 'Electrónica',
      tiempoEntrega: '3-5 días'
    },
    {
      id: 2,
      nombre: 'Distribuidora Global',
      rut: '77.234.567-8',
      contacto: 'María González',
      telefono: '+56 9 7654 3210',
      email: 'contacto@disglobal.cl',
      direccion: 'Calle Principal 456, Valparaíso',
      categoria: 'General',
      tiempoEntrega: '5-7 días'
    },
    {
      id: 3,
      nombre: 'AlimEx Proveedores',
      rut: '78.345.678-9',
      contacto: 'Carlos Rojas',
      telefono: '+56 9 6543 2109',
      email: 'pedidos@alimex.cl',
      direccion: 'Zona Industrial 789, Concepción',
      categoria: 'Alimentos',
      tiempoEntrega: '1-2 días'
    },
    {
      id: 4,
      nombre: 'OfficeMax Chile',
      rut: '79.456.789-0',
      contacto: 'Ana Martínez',
      telefono: '+56 9 5432 1098',
      email: 'ventas@officemax.cl',
      direccion: 'Centro Comercial, La Serena',
      categoria: 'Oficina',
      tiempoEntrega: '2-4 días'
    },
    {
      id: 5,
      nombre: 'SportsPro Ltda.',
      rut: '80.567.890-1',
      contacto: 'Pedro Sánchez',
      telefono: '+56 9 4321 0987',
      email: 'info@sportspro.cl',
      direccion: 'Av. Deportes 321, Antofagasta',
      categoria: 'Deportes',
      tiempoEntrega: '4-6 días'
    }
  ];
}

let productos = cargarProductos();
let proveedores = cargarProveedores();
let pedidos = cargarPedidos();
let movimientos = cargarMovimientos();

// Guardar datos iniciales
guardarProductos(productos);
guardarProveedores(proveedores);

// 🔹 Obtener todos los productos
app.get("/api/productos", (req, res) => {
  res.json(productos);
});

// 🔹 Obtener un producto por ID
app.get("/api/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (producto) {
    res.json(producto);
  } else {
    res.status(404).json({ error: "Producto no encontrado" });
  }
});

// 🔹 Agregar un producto
app.post("/api/productos", (req, res) => {
  const nuevo = req.body;
  nuevo.id = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
  productos.push(nuevo);
  guardarProductos(productos);
  registrarActividad(`Producto agregado: ${nuevo.nombre}`);
  res.json({ mensaje: "Producto agregado", producto: nuevo });
});

// 🔹 Actualizar un producto
app.put("/api/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);
  
  if (index !== -1) {
    productos[index] = { ...productos[index], ...req.body, id };
    guardarProductos(productos);
    registrarActividad(`Producto actualizado: ${productos[index].nombre}`);
    res.json({ mensaje: "Producto actualizado", producto: productos[index] });
  } else {
    res.status(404).json({ error: "Producto no encontrado" });
  }
});

// 🔹 Eliminar un producto
app.delete("/api/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);
  
  if (index !== -1) {
    const eliminado = productos[index];
    productos = productos.filter(p => p.id !== id);
    guardarProductos(productos);
    registrarActividad(`Producto eliminado: ${eliminado.nombre}`);
    res.json({ mensaje: "Producto eliminado", producto: eliminado });
  } else {
    res.status(404).json({ error: "Producto no encontrado" });
  }
});

// 🔹 Obtener productos por categoría
app.get("/api/productos/categoria/:categoria", (req, res) => {
  const categoria = req.params.categoria;
  const filtrados = productos.filter(p => p.categoria === categoria);
  res.json(filtrados);
});

// 🔹 Obtener alertas de stock bajo
app.get("/api/alertas", (req, res) => {
  const criticas = productos.filter(p => p.stock < 5);
  const bajas = productos.filter(p => p.stock >= 5 && p.stock < 10);
  res.json({
    criticas: criticas,
    bajas: bajas,
    total: criticas.length + bajas.length
  });
});

// 🔹 Obtener estadísticas
app.get("/api/estadisticas", (req, res) => {
  const totalProductos = productos.length;
  const totalStock = productos.reduce((sum, p) => sum + p.stock, 0);
  const valorTotal = productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);
  
  const categorias = [...new Set(productos.map(p => p.categoria))];
  const porCategoria = categorias.map(cat => {
    const productosEnCat = productos.filter(p => p.categoria === cat);
    return {
      categoria: cat,
      total: productosEnCat.length,
      stock: productosEnCat.reduce((sum, p) => sum + p.stock, 0),
      valor: productosEnCat.reduce((sum, p) => sum + (p.precio * p.stock), 0)
    };
  });
  
  res.json({
    totalProductos,
    totalStock,
    valorTotal,
    promedioStock: totalProductos > 0 ? (totalStock / totalProductos).toFixed(2) : 0,
    promedioPrecio: totalProductos > 0 ? (productos.reduce((sum, p) => sum + p.precio, 0) / totalProductos).toFixed(2) : 0,
    porCategoria
  });
});

// 🔹 Obtener historial
app.get("/api/historial", (req, res) => {
  const historial = cargarHistorial();
  res.json(historial);
});

// 🔹 Limpiar historial
app.delete("/api/historial", (req, res) => {
  guardarHistorial([]);
  res.json({ mensaje: "Historial eliminado" });
});

// ============================================
// ENDPOINTS PARA PROVEEDORES
// ============================================

// Obtener todos los proveedores
app.get("/api/proveedores", (req, res) => {
  res.json(proveedores);
});

// Obtener un proveedor por ID
app.get("/api/proveedores/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const proveedor = proveedores.find(p => p.id === id);
  if (proveedor) {
    res.json(proveedor);
  } else {
    res.status(404).json({ error: "Proveedor no encontrado" });
  }
});

// Agregar un proveedor
app.post("/api/proveedores", (req, res) => {
  const nuevo = req.body;
  nuevo.id = proveedores.length > 0 ? Math.max(...proveedores.map(p => p.id)) + 1 : 1;
  proveedores.push(nuevo);
  guardarProveedores(proveedores);
  registrarActividad(`Proveedor agregado: ${nuevo.nombre}`);
  registrarMovimiento('ajuste', `Nuevo proveedor agregado: ${nuevo.nombre}`, null, req.body.usuario || 'Sistema');
  res.json({ mensaje: "Proveedor agregado", proveedor: nuevo });
});

// Actualizar un proveedor
app.put("/api/proveedores/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = proveedores.findIndex(p => p.id === id);
  
  if (index !== -1) {
    proveedores[index] = { ...proveedores[index], ...req.body, id };
    guardarProveedores(proveedores);
    registrarActividad(`Proveedor actualizado: ${proveedores[index].nombre}`);
    registrarMovimiento('ajuste', `Proveedor actualizado: ${proveedores[index].nombre}`, null, req.body.usuario || 'Sistema');
    res.json({ mensaje: "Proveedor actualizado", proveedor: proveedores[index] });
  } else {
    res.status(404).json({ error: "Proveedor no encontrado" });
  }
});

// Eliminar un proveedor
app.delete("/api/proveedores/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = proveedores.findIndex(p => p.id === id);
  
  if (index !== -1) {
    const eliminado = proveedores[index];
    proveedores = proveedores.filter(p => p.id !== id);
    guardarProveedores(proveedores);
    registrarActividad(`Proveedor eliminado: ${eliminado.nombre}`);
    registrarMovimiento('ajuste', `Proveedor eliminado: ${eliminado.nombre}`, null, req.query.usuario || 'Sistema');
    res.json({ mensaje: "Proveedor eliminado", proveedor: eliminado });
  } else {
    res.status(404).json({ error: "Proveedor no encontrado" });
  }
});

// ============================================
// ENDPOINTS PARA PEDIDOS
// ============================================

// Obtener todos los pedidos
app.get("/api/pedidos", (req, res) => {
  res.json(pedidos);
});

// Obtener un pedido por ID
app.get("/api/pedidos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const pedido = pedidos.find(p => p.id === id);
  if (pedido) {
    res.json(pedido);
  } else {
    res.status(404).json({ error: "Pedido no encontrado" });
  }
});

// Crear un pedido
app.post("/api/pedidos", (req, res) => {
  const nuevo = req.body;
  nuevo.id = pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;
  nuevo.fecha = new Date().toLocaleString('es-ES').split(',')[0];
  pedidos.push(nuevo);
  guardarPedidos(pedidos);
  registrarActividad(`Pedido creado #${nuevo.id}`);
  registrarMovimiento('pedido', `Nuevo pedido creado #${nuevo.id} - $${nuevo.total.toLocaleString()}`, null, nuevo.creadoPor || 'Sistema');
  res.json({ mensaje: "Pedido creado", pedido: nuevo });
});

// Actualizar un pedido
app.put("/api/pedidos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = pedidos.findIndex(p => p.id === id);
  
  if (index !== -1) {
    pedidos[index] = { ...pedidos[index], ...req.body, id };
    guardarPedidos(pedidos);
    registrarActividad(`Pedido actualizado #${id}`);
    
    // Si se completó el pedido, actualizar stock
    if (req.body.estado === 'completado' && pedidos[index].items) {
      pedidos[index].items.forEach(item => {
        const producto = productos.find(p => p.id === item.productoId);
        if (producto) {
          producto.stock += item.cantidad;
        }
      });
      guardarProductos(productos);
      registrarMovimiento('entrada', `Pedido #${id} completado - Stock actualizado`, null, req.body.usuario || 'Sistema');
    }
    
    res.json({ mensaje: "Pedido actualizado", pedido: pedidos[index] });
  } else {
    res.status(404).json({ error: "Pedido no encontrado" });
  }
});

// Eliminar/Cancelar un pedido
app.delete("/api/pedidos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = pedidos.findIndex(p => p.id === id);
  
  if (index !== -1) {
    pedidos[index].estado = 'cancelado';
    guardarPedidos(pedidos);
    registrarActividad(`Pedido cancelado #${id}`);
    registrarMovimiento('ajuste', `Pedido #${id} cancelado`, null, req.query.usuario || 'Sistema');
    res.json({ mensaje: "Pedido cancelado", pedido: pedidos[index] });
  } else {
    res.status(404).json({ error: "Pedido no encontrado" });
  }
});

// ============================================
// ENDPOINTS PARA MOVIMIENTOS
// ============================================

// Obtener todos los movimientos
app.get("/api/movimientos", (req, res) => {
  res.json(movimientos);
});

// Registrar un movimiento
app.post("/api/movimientos", (req, res) => {
  const { tipo, descripcion, productoId, usuario } = req.body;
  registrarMovimiento(tipo, descripcion, productoId, usuario || 'Sistema');
  movimientos = cargarMovimientos();
  res.json({ mensaje: "Movimiento registrado", movimientos: movimientos.slice(0, 10) });
});

// Limpiar movimientos
app.delete("/api/movimientos", (req, res) => {
  guardarMovimientos([]);
  movimientos = [];
  res.json({ mensaje: "Movimientos eliminados" });
});

// ============================================
// INICIAR SERVIDOR
// ============================================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor backend escuchando en http://localhost:${PORT}`);
  console.log(`📊 Productos cargados: ${productos.length}`);
  console.log(`📁 Archivo de datos: ${DATA_FILE}`);
});
