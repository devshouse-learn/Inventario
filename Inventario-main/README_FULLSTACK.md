# 🏢 Sistema de Inventario Profesional - Full Stack

## 📋 Cambios Implementados

### ✅ 1. Inicio de Sesión Simplificado
- **Cualquier correo y contraseña** son aceptados para Admin, Empleado
- **Solo Gerente** requiere el código especial **1510**
- Los invitados acceden sin credenciales

### ✅ 2. Backend Completamente Funcional
- Todos los datos se guardan en archivos JSON en el servidor
- API REST completa para:
  - Productos (CRUD completo)
  - Proveedores (CRUD completo)
  - Pedidos (CRUD completo)
  - Movimientos/Historial
  - Estadísticas

### ✅ 3. Categorías Disponibles
El sistema incluye **8 categorías** con productos:
- 📱 **Electrónica** (5 productos)
- 💎 **Accesorios** (5 productos)
- 📝 **Oficina** (5 productos)
- 🏠 **Hogar** (5 productos)
- ⚽ **Deportes** (5 productos)
- 🍎 **Alimentos** (5 productos)
- 🥤 **Bebidas** (5 productos)
- 🧼 **Limpieza** (5 productos)

**Total: 40 productos iniciales**

---

## 🚀 Cómo Iniciar el Sistema

### Paso 1: Instalar Dependencias

```bash
cd backend
npm install
```

### Paso 2: Iniciar el Servidor Backend

```bash
cd backend
node app.js
```

Deberías ver:
```
✅ Servidor backend escuchando en http://localhost:3000
📊 Productos cargados: 40
📁 Archivo de datos: C:\...\backend\productos.json
```

### Paso 3: Abrir el Frontend

Abre el archivo en tu navegador:
```
frontend/sistema_inventario_completo.html
```

---

## 🔐 Credenciales de Acceso

### 👨‍💼 Administrador
- **Email:** Cualquier correo (ej: admin@empresa.com)
- **Contraseña:** Cualquier contraseña
- **Permisos:** Acceso total

### 🎯 Gerente (requiere código)
- **Email:** Cualquier correo (ej: gerente@miempresa.com)
- **Contraseña:** Cualquier contraseña
- **Código Gerencial:** **1510** ⚠️ (OBLIGATORIO)
- **Permisos:** Gestión completa (no puede eliminar)

### 👤 Empleado
- **Email:** Cualquier correo (ej: juan@empresa.com)
- **Contraseña:** Cualquier contraseña
- **Permisos:** Inventario, pedidos, alertas

### 🔍 Invitado
- **Sin credenciales**
- **Permisos:** Solo lectura

---

## 📊 Archivos de Datos (Backend)

El servidor crea automáticamente estos archivos JSON:

```
backend/
├── productos.json       ← Todos los productos
├── proveedores.json     ← Proveedores registrados
├── pedidos.json         ← Órdenes de compra
├── movimientos.json     ← Historial de acciones
└── historial.json       ← Log de actividades
```

**✅ Todos los cambios se guardan automáticamente en estos archivos**

---

## 🌐 Endpoints de la API

### Productos
- `GET /api/productos` - Listar todos
- `GET /api/productos/:id` - Obtener uno
- `POST /api/productos` - Crear nuevo
- `PUT /api/productos/:id` - Actualizar
- `DELETE /api/productos/:id` - Eliminar

### Proveedores
- `GET /api/proveedores` - Listar todos
- `GET /api/proveedores/:id` - Obtener uno
- `POST /api/proveedores` - Crear nuevo
- `PUT /api/proveedores/:id` - Actualizar
- `DELETE /api/proveedores/:id` - Eliminar

### Pedidos
- `GET /api/pedidos` - Listar todos
- `GET /api/pedidos/:id` - Obtener uno
- `POST /api/pedidos` - Crear nuevo
- `PUT /api/pedidos/:id` - Actualizar (completar pedido)
- `DELETE /api/pedidos/:id` - Cancelar pedido

### Movimientos
- `GET /api/movimientos` - Ver historial
- `POST /api/movimientos` - Registrar acción
- `DELETE /api/movimientos` - Limpiar historial

### Estadísticas
- `GET /api/estadisticas` - Métricas completas
- `GET /api/alertas` - Stock bajo

---

## 💡 Características del Sistema

### 🔄 Sincronización en Tiempo Real
- Todos los cambios se guardan en el backend
- Si el servidor no está disponible, funciona en modo local
- Sincronización automática al reconectar

### 🏷️ Códigos de Barras
- Generación automática EAN-13
- Búsqueda por código
- Función de escaneo simulado

### 📊 Dashboard Completo
- Valor total del inventario
- Stock disponible
- Alertas automáticas
- Predicción de demanda

### 📦 Gestión de Lotes y Vencimientos
- Control FIFO
- Alertas de vencimiento (30 días)
- Descarte automático de vencidos

### 🏭 Proveedores
- Información completa
- Tiempos de entrega
- Productos asociados

### 📋 Sistema de Pedidos
- Crear órdenes de compra
- Actualización automática de stock
- Estados: Pendiente, En Proceso, Completado, Cancelado

### 📈 Análisis y Reportes
- Estadísticas por categoría
- Predicción de demanda
- Productos más/menos stock
- Rotación de inventario

---

## 🛠️ Solución de Problemas

### ❌ Error: Cannot connect to backend
**Solución:** Asegúrate de que el servidor backend esté corriendo
```bash
cd backend
node app.js
```

### ❌ Error: CORS policy
**Solución:** El servidor ya tiene CORS habilitado. Verifica que uses `http://localhost`

### ❌ Los datos no se guardan
**Solución:** 
1. Verifica que el servidor backend esté corriendo
2. Revisa la consola del navegador (F12)
3. Si el servidor está caído, los datos se guardan localmente

### ⚠️ Modo Local Activado
El sistema funciona en modo local si:
- El servidor backend no está iniciado
- No hay conexión a `http://localhost:3000`
- Los datos se guardan en LocalStorage del navegador

---

## 📱 Modo de Uso

### Para Administradores
1. Inicia sesión con cualquier correo
2. Gestiona productos, proveedores, pedidos
3. Revisa estadísticas y predicciones
4. Elimina productos si es necesario

### Para Gerentes
1. Inicia sesión con cualquier correo
2. **Ingresa el código 1510**
3. Gestiona inventario completo
4. Crea pedidos a proveedores
5. No puedes eliminar productos

### Para Empleados
1. Inicia sesión con cualquier correo
2. Ve y edita inventario
3. Crea pedidos
4. Revisa alertas

### Para Invitados
1. Accede sin credenciales
2. Solo puedes ver el inventario
3. No puedes hacer cambios

---

## 🔒 Seguridad

- **Código Gerencial 1510:** Protege acciones gerenciales
- **Roles y Permisos:** Control granular de acceso
- **Registro de Acciones:** Cada cambio queda registrado
- **Usuario Responsable:** Se identifica quién hizo cada acción

---

## 🎯 Próximas Mejoras

- ☁️ Base de datos SQL
- 🔐 Autenticación JWT
- 📧 Notificaciones por email
- 📱 App móvil
- 🖨️ Reportes PDF
- 📊 Gráficos interactivos
- 🌐 Multi-idioma

---

## 📞 Soporte

Para problemas o consultas, revisa:
1. La consola del navegador (F12)
2. Los logs del servidor backend
3. Los archivos JSON en la carpeta backend

---

¡El sistema está completamente funcional! 🚀

**Versión:** 2.0 Full Stack  
**Fecha:** 8 de Febrero de 2026  
**Backend:** Node.js + Express  
**Frontend:** HTML5 + JavaScript ES6+  
