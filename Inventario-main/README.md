# Sistema de Inventario - Versión Mejorada

Sistema completo de gestión de inventario con funcionalidades avanzadas, sin necesidad de instalación de dependencias.

## ✨ Características Principales

### 📋 Gestión de Productos
- ✅ Agregar, editar y eliminar productos
- ✅ Búsqueda en tiempo real
- ✅ Filtrado por categoría y nivel de stock
- ✅ Ordenamiento por cualquier columna

### ⚠️ Sistema de Alertas
- 🔴 Alertas críticas (stock < 5)
- 🟡 Alertas de advertencia (stock < 10)
- 🔔 Notificaciones toast elegantes
- 📊 Contador de alertas en tiempo real

### 📈 Estadísticas y Reportes
- 📊 Dashboard con métricas clave
- 📉 Gráficos visuales con Canvas
- 💰 Top 5 productos por valor
- 📑 Estadísticas por categoría

### 🎨 Interfaz Avanzada
- 🌙 Modo oscuro/claro
- 🎯 Badges de estado visual
- ✨ Animaciones suaves
- 📱 Diseño responsivo

### 📜 Historial y Auditoría
- 🕐 Registro de todas las actividades
- 📅 Fecha y hora de cada acción
- 🔍 Últimas 50 acciones registradas

### 💾 Almacenamiento
- 💿 LocalStorage del navegador
- 📤 Exportar a JSON
- 📥 Importar desde JSON
- 🔄 Sincronización automática

## 🚀 Cómo Usar

### Opción 1: Archivo Standalone (Recomendado)
Simplemente abre el archivo en tu navegador:
```
INVENTARIO_COMPLETO.html
```
O también:
```
frontend/index.html
```

### Opción 2: Con Backend (Requiere Node.js)

1. **Instalar dependencias del backend:**
```powershell
cd backend
npm install express cors
```

2. **Iniciar el servidor backend:**
```powershell
node app.js
```

3. **Abrir el frontend:**
```powershell
cd ../frontend
python -m http.server 8000
```

Luego abre: `http://localhost:8000`

## 📊 Funcionalidades Detalladas

### Búsqueda y Filtrado
- 🔍 Búsqueda por nombre o categoría en tiempo real
- 🗂️ Filtro por categoría específica
- 📦 Filtro por nivel de stock (bajo/medio/alto)
- 🔄 Botón para limpiar todos los filtros

### Ordenamiento
- ↕️ Click en encabezados de tabla para ordenar
- ↑ Orden ascendente
- ↓ Orden descendente
- 🔄 Toggle entre ordenes

### Estadísticas
- 📊 Total de productos
- 📦 Stock total
- 💰 Valor total del inventario
- 📊 Promedio de stock por producto
- 💵 Precio promedio
- 📈 Gráfico de barras por categoría
- 🏆 Top 5 productos más valiosos

### Alertas
- 🔴 **Crítico**: Productos con menos de 5 unidades
- 🟡 **Advertencia**: Productos con 5-9 unidades
- 🟢 **Normal**: Productos con 10+ unidades
- ⚡ Notificación automática al inicio si hay alertas críticas

## 💾 Gestión de Datos

### Dónde se Guardan los Datos
Los datos se almacenan en **LocalStorage** del navegador:
- `inventario_productos`: Lista de productos
- `inventario_historial`: Registro de actividades
- `modo_oscuro`: Preferencia de tema

### Exportar Datos
1. Click en **"💾 Exportar Datos"** en el header
2. Se descarga un archivo `inventario_productos.json`

### Importar Datos
1. Click en **"📁 Importar Datos"** en el header
2. Selecciona un archivo JSON válido
3. Los datos se cargan automáticamente

### Ver Datos JSON
Navega a **"💾 Ver Datos JSON"** para:
- Ver la estructura completa de datos
- Copiar JSON al portapapeles
- Descargar archivo JSON

## 🎯 Atajos y Tips

- **Modo Oscuro**: Click en 🌙 para activar/desactivar
- **Búsqueda Rápida**: Comienza a escribir para filtrar instantáneamente
- **Ordenar**: Click en cualquier encabezado de columna
- **Edición Rápida**: Desde alertas puedes editar directamente el stock
- **Ver Alertas**: El badge rojo muestra cuántas alertas tienes

## 🛠️ Estructura del Proyecto

```
Inventario-main/
├── INVENTARIO_COMPLETO.html    # Sistema completo standalone
├── INICIAR_INVENTARIO.bat      # Script de inicio Windows
├── README.md                    # Esta documentación
├── backend/
│   ├── app.js                   # Servidor Express
│   ├── productos.json           # Base de datos JSON
│   └── package.json             # Dependencias Node
└── frontend/
    ├── index.html              # Interfaz web (actualizada)
    └── app.js                  # Lógica JavaScript (legacy)
```

## 📝 Notas Importantes

- ✅ **Sin instalación**: El archivo standalone funciona sin dependencias
- ✅ **Datos persistentes**: Se guardan automáticamente en LocalStorage
- ✅ **Compatible**: Funciona en Chrome, Firefox, Edge, Safari
- ⚠️ **LocalStorage**: Los datos se guardan por dominio/archivo
- 💡 **Respaldo**: Exporta regularmente tus datos a JSON

## 🆘 Solución de Problemas

### Los datos no se guardan
- Verifica que el navegador permita LocalStorage
- No uses modo incógnito (los datos se borran al cerrar)

### El gráfico no se muestra
- Espera unos segundos a que se renderice
- Refresca la página

### No veo mis productos
- Verifica LocalStorage en DevTools (F12 → Application → Local Storage)
- Importa un archivo JSON de respaldo si lo tienes

## 📞 Contacto y Soporte

Desarrollado por: **DevHouse Team**
Fecha: Febrero 2026

---

**¡Disfruta gestionando tu inventario! 🎉**
