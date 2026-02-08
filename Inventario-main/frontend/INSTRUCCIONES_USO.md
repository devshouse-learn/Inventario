# 🏢 Sistema de Inventario Profesional - Manual de Usuario

## 📋 Índice
1. [Inicio de Sesión](#inicio-de-sesión)
2. [Roles y Permisos](#roles-y-permisos)
3. [Funcionalidades Principales](#funcionalidades-principales)
4. [Características Avanzadas](#características-avanzadas)

---

## 🔐 Inicio de Sesión

El sistema cuenta con 4 tipos de usuarios diferentes:

### 1. 👨‍💼 Administrador
- **Email:** admin@empresa.com
- **Contraseña:** admin123
- **Permisos:** Acceso total al sistema

### 2. 🎯 Gerente
- **Email:** gerente@empresa.com
- **Contraseña:** gerente123
- **Código de Acceso:** 1510
- **Permisos:** Gestión completa excepto eliminaciones críticas

### 3. 👤 Empleado
- **Email:** empleado@empresa.com
- **Contraseña:** empleado123
- **Permisos:** Acceso a inventario, pedidos y alertas

### 4. 🔍 Invitado
- **Sin credenciales requeridas**
- **Permisos:** Solo lectura del inventario

---

## 🎭 Roles y Permisos

| Funcionalidad | Admin | Gerente | Empleado | Invitado |
|---------------|-------|---------|----------|----------|
| Ver Inventario | ✅ | ✅ | ✅ | ✅ |
| Agregar Productos | ✅ | ✅ | ✅ | ❌ |
| Editar Productos | ✅ | ✅ | ✅ | ❌ |
| Eliminar Productos | ✅ | ❌ | ❌ | ❌ |
| Gestión de Proveedores | ✅ | ✅ | ❌ | ❌ |
| Gestión de Pedidos | ✅ | ✅ | ✅ | ❌ |
| Estadísticas | ✅ | ✅ | ❌ | ❌ |
| Historial | ✅ | ✅ | ✅ | ❌ |
| Alertas | ✅ | ✅ | ✅ | ✅ |

---

## 📦 Funcionalidades Principales

### 1️⃣ Gestión de Inventario

**Características incluidas:**
- 📊 **Control de Stock en Tiempo Real**
  - Actualización automática con cada movimiento
  - Vista completa del inventario
  - Filtros por categoría y búsqueda

- 🏷️ **Códigos de Barras**
  - Generación automática de códigos EAN-13
  - Búsqueda por código de barras
  - Función de escaneo simulado

- 📍 **Ubicación de Productos**
  - Asignación de estantes/ubicaciones
  - Fácil localización en bodega

**Cómo agregar un producto:**
1. Click en "➕ Nuevo Producto"
2. Completar información:
   - Nombre del producto
   - Categoría (o crear nueva)
   - Precio
   - Stock inicial
   - Stock mínimo (alertas)
   - Lote y fecha de vencimiento
   - Proveedor
   - Ubicación en bodega
3. El código de barras se genera automáticamente
4. Click en "💾 Guardar Producto"

### 2️⃣ Gestión de Proveedores

**Información almacenada:**
- Nombre y RUT de la empresa
- Contacto principal
- Teléfono y email
- Dirección
- Categoría de productos
- Tiempo estimado de entrega

**Funciones:**
- Agregar nuevos proveedores
- Editar información existente
- Ver productos asociados
- Eliminar proveedores (solo Admin)

### 3️⃣ Sistema de Pedidos

**Flujo completo de pedidos:**

1. **Crear Pedido:**
   - Seleccionar proveedor
   - Agregar productos y cantidades
   - Definir fecha de entrega estimada
   - Agregar notas adicionales
   - El sistema calcula el total automáticamente

2. **Estados de Pedido:**
   - 🟡 **Pendiente:** Recién creado
   - 🔵 **En Proceso:** En gestión
   - 🟢 **Completado:** Stock actualizado
   - 🔴 **Cancelado:** Pedido cancelado

3. **Completar Pedido:**
   - Al marcar como "Completado"
   - El stock se actualiza automáticamente
   - Se registra en el historial

### 4️⃣ Gestión de Lotes y Vencimientos

**Control FIFO (First In, First Out):**
- Cada producto tiene fecha de vencimiento
- Sistema de lotes para trazabilidad
- Alertas automáticas:
  - ⚠️ Productos que vencen en 30 días
  - 🚨 Productos ya vencidos

**Acciones:**
- Visualización de días restantes
- Descarte de productos vencidos
- Alertas por colores en el inventario

### 5️⃣ Sistema de Alertas

**Tipos de alertas:**

1. **🚨 Stock Crítico**
   - Productos debajo del stock mínimo
   - Muestra cantidad faltante
   - Información del proveedor

2. **📅 Próximos a Vencer**
   - Productos con menos de 30 días
   - Advertencia temprana
   - Lote y fecha específica

3. **🗑️ Productos Vencidos**
   - Listado de productos caducados
   - Opción de descarte
   - Actualización automática de stock

### 6️⃣ Estadísticas y Análisis

**Métricas disponibles:**
- Total de productos únicos
- Stock total en unidades
- Valor total del inventario
- Productos con alertas
- Análisis por categoría
- Productos con mayor/menor stock

**🔮 Predicción de Demanda:**
- Algoritmo que estima días restantes de stock
- Identifica productos que podrían agotarse
- Clasificación por urgencia:
  - 🚨 URGENTE (< 15 días)
  - ⚠️ Planificar (15-30 días)
  - ✅ OK (> 30 días)

### 7️⃣ Historial de Movimientos

**Registro completo de:**
- ✅ Entradas (nuevos productos, pedidos completados)
- ❌ Salidas (ventas, descartes)
- 🔧 Ajustes (correcciones de stock)
- 🔄 Transferencias (entre bodegas)
- 📋 Pedidos (órdenes de compra)

**Filtros:**
- Por tipo de movimiento
- Por rango de fechas
- Buscar por usuario responsable

---

## 🌟 Características Avanzadas

### 🔄 Control en Tiempo Real
Cada acción actualiza inmediatamente:
- Niveles de stock
- Valor del inventario
- Alertas automáticas
- Historial de movimientos

### 🏷️ Búsqueda por Código de Barras
1. Click en "📷 Escanear Código"
2. Ingresar código de barras
3. Sistema localiza el producto instantáneamente

### 📊 Dashboard Visual
- Tarjetas con métricas clave
- Gráficos y estadísticas
- Color coding para alertas
- Información en tiempo real

### 🌙 Modo Oscuro
- Toggle entre modo claro y oscuro
- Preferencia guardada automáticamente
- Mejor visualización en diferentes condiciones

### 💾 Almacenamiento Local
- Todos los datos se guardan en el navegador
- No requiere servidor
- Persistencia entre sesiones
- Respaldo manual disponible

### 📱 Diseño Responsivo
- Adaptable a diferentes tamaños de pantalla
- Optimizado para tablets
- Accesible desde dispositivos móviles

---

## 🔒 Seguridad

### Control de Acceso
- Sistema de autenticación por rol
- Permisos granulares
- Registro de todas las acciones
- Identificación de usuario en cada movimiento

### Código Gerencial
- Capa adicional de seguridad para gerentes
- Código hardcoded: **1510**
- Previene accesos no autorizados

---

## 💡 Mejores Prácticas

### Para Administradores:
1. Revisar diariamente las alertas de stock
2. Configurar stocks mínimos apropiados
3. Mantener información de proveedores actualizada
4. Revisar predicción de demanda semanalmente

### Para la Gestión de Productos:
1. Siempre asignar una ubicación física
2. Registrar correctamente lotes y vencimientos
3. Mantener códigos de barras únicos
4. Actualizar stock inmediatamente tras movimientos

### Para Pedidos:
1. Crear pedidos con anticipación
2. Verificar tiempos de entrega de proveedores
3. Completar pedidos solo cuando la mercancía llega
4. Agregar notas relevantes (número de factura, etc.)

---

## 🆘 Solución de Problemas

**P: No puedo eliminar un producto**
R: Solo los Administradores pueden eliminar productos. Gerentes y Empleados solo pueden editarlos.

**P: El código de barras ya existe**
R: Cada código debe ser único. Use el botón "🔄 Generar Código" para crear uno nuevo.

**P: No veo la opción de Proveedores**
R: Los Empleados e Invitados no tienen acceso a la gestión de proveedores.

**P: ¿Cómo recupero mi contraseña?**
R: Por defecto las contraseñas están en este manual. En producción, implementar sistema de recuperación.

**P: Los datos desaparecieron**
R: Los datos se guardan en LocalStorage del navegador. Si limpió el caché, se pierden. Implementar exportación/importación de datos.

---

## 📞 Soporte

Para más información o personalización del sistema, contacte al administrador del sistema.

**Versión:** 1.0  
**Fecha:** Febrero 2026  
**Desarrollado con:** HTML5, CSS3, JavaScript ES6  

---

## 🎯 Próximas Características (Roadmap)

- ☁️ Sincronización en la nube
- 📱 App móvil nativa
- 🔗 Integración con punto de venta
- 💳 Gestión de e-commerce
- 📧 Notificaciones por email
- 📊 Reportes PDF descargables
- 🌐 Multiidioma
- 🔐 Autenticación avanzada (2FA)

---

¡Gracias por usar el Sistema de Inventario Profesional! 🚀
