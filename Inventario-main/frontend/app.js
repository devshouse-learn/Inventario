// -------------------------
// Datos simulados
// -------------------------
let productos = [
    { id: 1, nombre: "Laptop", categoria: "Electrónica", precio: 1200, stock: 15 },
    { id: 2, nombre: "Mouse", categoria: "Accesorios", precio: 25, stock: 50 },
    { id: 3, nombre: "Teclado", categoria: "Accesorios", precio: 40, stock: 30 },
];

let categorias = ["Electrónica", "Accesorios", "Oficina"];

// -------------------------
// FUNCIONES DE UI / VISTAS
// -------------------------

// Inventario
function vistaInventario() {
    let html = `
        <h2>Inventario</h2>
        <table>
            <tr><th>ID</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th></tr>
    `;
    productos.forEach(p => {
        html += `<tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>${p.precio}</td>
            <td>${p.stock}</td>
        </tr>`;
    });
    html += "</table>";
    document.getElementById("contenido").innerHTML = html;
}

// Categorías
function vistaCategorias() {
    let html = `<h2>Categorías</h2><ul>`;
    categorias.forEach(cat => {
        html += `<li><button onclick="filtrarCategoria('${cat}')">${cat}</button></li>`;
    });
    html += "</ul>";
    document.getElementById("contenido").innerHTML = html;
}

// Filtrar por categoría
function filtrarCategoria(cat) {
    let filtrados = productos.filter(p => p.categoria === cat);
    let html = `<h2>Productos en "${cat}"</h2>
        <table>
            <tr><th>ID</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th></tr>
    `;
    filtrados.forEach(p => {
        html += `<tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>${p.precio}</td>
            <td>${p.stock}</td>
        </tr>`;
    });
    html += "</table>";
    document.getElementById("contenido").innerHTML = html;
}

// Notificaciones
function vistaNotificaciones() {
    document.getElementById("contenido").innerHTML = "<h2>Notificaciones</h2><p>No hay notificaciones por el momento.</p>";
}

// Historial de Actividad
function vistaHistorial() {
    document.getElementById("contenido").innerHTML = "<h2>Historial de Actividad</h2><p>Registro de acciones recientes...</p>";
}

// Estadísticas por categoría
function vistaEstadisticas() {
    document.getElementById("contenido").innerHTML = "<h2>Estadísticas por Categoría</h2><p>Estadísticas generadas aquí...</p>";
}

// -------------------------
// EVENTOS DE BOTONES
// -------------------------

document.getElementById("navInventario").addEventListener("click", vistaInventario);
document.getElementById("navCategorias").addEventListener("click", vistaCategorias);
document.getElementById("navNotificaciones").addEventListener("click", vistaNotificaciones);
document.getElementById("navHistorial").addEventListener("click", vistaHistorial);
document.getElementById("navEstadisticas").addEventListener("click", vistaEstadisticas);

// Opcionales del header
document.getElementById("btnReporte").addEventListener("click", () => {
    alert("Abrir reporte (función aún por implementar)");
});
document.getElementById("btnNuevoPedido").addEventListener("click", () => {
    alert("Crear nuevo pedido (función aún por implementar)");
});
document.getElementById("btnEscanear").addEventListener("click", () => {
    alert("Escanear QR/BarCode (función aún por implementar)");
});
document.getElementById("btnSincronizar").addEventListener("click", () => {
    alert("Sincronizar con servidor (función aún por implementar)");
});

// -------------------------
// INICIAL
// -------------------------
cargarInventario(); // muestra inventario al iniciar

const contenido = document.getElementById("contenido");

// 📊 Muestra todos los productos
async function mostrarInventario() {
    try {
        const res = await fetch("http://localhost:3000/api/productos");
        const productos = await res.json();

        let html = `
          <h2>📋 Inventario Completo</h2>
          <table>
            <tr><th>ID</th><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th></tr>
        `;

        productos.forEach(p => {
            html += `<tr>
              <td>${p.id}</td>
              <td>${p.nombre}</td>
              <td>${p.categoria}</td>
              <td>$${p.precio}</td>
              <td>${p.stock}</td>
            </tr>`;
        });

        html += "</table>";
        contenido.innerHTML = html;
    } catch (error) {
        contenido.innerHTML = `<h2>❌ Error al cargar inventario</h2><p>Asegúrate de que el backend esté corriendo en http://localhost:3000</p>`;
        console.error("Error:", error);
    }
}

// 🗂️ Muestra botones con categorías
async function mostrarCategorias() {
    try {
        const res = await fetch("http://localhost:3000/api/productos");
        const productos = await res.json();
        const categorias = [...new Set(productos.map(p => p.categoria))];

        let html = "<h2>🗂️ Categorías Disponibles</h2><div style='margin-top: 20px;'>";

        categorias.forEach(cat => {
          html += `<button style="
            padding: 15px 30px; 
            margin: 10px; 
            font-size: 16px; 
            background: #28a745; 
            color: white; 
            border: none; 
            border-radius: 5px; 
            cursor: pointer;
          " onclick="mostrarPorCategoria('${cat}')">${cat}</button>`;
        });

        html += "</div>";
        contenido.innerHTML = html;
    } catch (error) {
        contenido.innerHTML = `<h2>❌ Error al cargar categorías</h2>`;
        console.error("Error:", error);
    }
}

// 🔍 Mostrar por categoría
async function mostrarPorCategoria(cat) {
    try {
        const res = await fetch(`http://localhost:3000/api/productos/categoria/${cat}`);
        const filtrados = await res.json();

        let html = `<h2>🔍 Productos en "${cat}"</h2><table>
          <tr><th>ID</th><th>Nombre</th><th>Precio</th><th>Stock</th></tr>
        `;
        filtrados.forEach(p => {
          html += `<tr>
            <td>${p.id}</td><td>${p.nombre}</td><td>$${p.precio}</td><td>${p.stock}</td>
          </tr>`;
        });

        html += "</table>";
        html += `<br><button style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;" onclick="mostrarCategorias()">⬅️ Volver a Categorías</button>`;
        contenido.innerHTML = html;
    } catch (error) {
        contenido.innerHTML = `<h2>❌ Error al filtrar por categoría</h2>`;
        console.error("Error:", error);
    }
}

// 🔔 Notificaciones
function mostrarNotificaciones() {
    contenido.innerHTML = `
        <h2>🔔 Notificaciones</h2>
        <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <p>✅ Sistema funcionando correctamente</p>
            <p>📦 3 productos en inventario</p>
            <p>💾 Datos guardados en productos.json</p>
        </div>
    `;
}

// 📜 Historial
function mostrarHistorial() {
    contenido.innerHTML = `
        <h2>📜 Historial de Actividad</h2>
        <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <p>📝 Inventario cargado correctamente</p>
            <p>🔄 Última sincronización: Ahora</p>
        </div>
    `;
}

// 📈 Estadísticas
async function mostrarEstadisticas() {
    try {
        const res = await fetch("http://localhost:3000/api/productos");
        const productos = await res.json();
        
        const totalProductos = productos.length;
        const totalStock = productos.reduce((sum, p) => sum + p.stock, 0);
        const valorTotal = productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);

        contenido.innerHTML = `
            <h2>📈 Estadísticas del Inventario</h2>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 20px;">
                <div style="background: #007bff; color: white; padding: 30px; border-radius: 8px; text-align: center;">
                    <h3>Total Productos</h3>
                    <p style="font-size: 36px; font-weight: bold;">${totalProductos}</p>
                </div>
                <div style="background: #28a745; color: white; padding: 30px; border-radius: 8px; text-align: center;">
                    <h3>Stock Total</h3>
                    <p style="font-size: 36px; font-weight: bold;">${totalStock}</p>
                </div>
                <div style="background: #ffc107; color: white; padding: 30px; border-radius: 8px; text-align: center;">
                    <h3>Valor Total</h3>
                    <p style="font-size: 36px; font-weight: bold;">$${valorTotal.toLocaleString()}</p>
                </div>
            </div>
        `;
    } catch (error) {
        contenido.innerHTML = `<h2>❌ Error al generar estadísticas</h2>`;
        console.error("Error:", error);
    }
}

// 🎯 Eventos de botones del menú
document.getElementById("btnInventario").onclick = mostrarInventario;
document.getElementById("btnCategorias").onclick = mostrarCategorias;
document.getElementById("btnNotificaciones").onclick = mostrarNotificaciones;
document.getElementById("btnHistorial").onclick = mostrarHistorial;
document.getElementById("btnEstadisticas").onclick = mostrarEstadisticas;

// 🎯 Eventos de botones del header
document.getElementById("btnReporte").onclick = () => {
    alert("📊 Generando reporte... (Funcionalidad en desarrollo)");
};

document.getElementById("btnNuevoPedido").onclick = () => {
    alert("📦 Crear nuevo pedido... (Funcionalidad en desarrollo)");
};

document.getElementById("btnEscanear").onclick = () => {
    alert("📟 Escaneo de QR/BarCode... (Funcionalidad en desarrollo)");
};

document.getElementById("btnSincronizar").onclick = async () => {
    await mostrarInventario();
    alert("☁️ Sincronización completada");
};

// 🚀 Mostrar inventario al cargar
mostrarInventario();