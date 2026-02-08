# Sistema de Inventario - Instrucciones de Uso

## 📦 Requisitos Previos
- Node.js instalado (versión 14 o superior)
- Navegador web moderno

## 🚀 Cómo Ejecutar el Proyecto

### 1️⃣ Instalar Dependencias del Backend
Abre PowerShell y navega a la carpeta del backend:

```powershell
cd "c:\Users\Usuario\Documents\Visual Studio Code\Inventario\Inventario-main\backend"
npm install express cors
```

### 2️⃣ Iniciar el Servidor Backend
En la misma terminal, ejecuta:

```powershell
node app.js
```

Deberías ver el mensaje: `Servidor backend escuchando en http://localhost:3000`

### 3️⃣ Abrir el Frontend
Hay dos opciones:

**Opción A - Servidor Simple con Python:**
Abre una nueva terminal PowerShell y navega a la carpeta frontend:

```powershell
cd "c:\Users\Usuario\Documents\Visual Studio Code\Inventario\Inventario-main\frontend"
python -m http.server 8000
```

Luego abre tu navegador en: `http://localhost:8000`

**Opción B - Abrir Directamente:**
Navega a la carpeta frontend y abre `index.html` con doble clic (se abrirá en tu navegador predeterminado).

## 📊 Ver los Datos
Los datos se guardan en: `backend/productos.json`

Puedes abrir este archivo con cualquier editor de texto para ver o modificar los productos directamente.

## ✅ Verificar que Todo Funciona
1. El backend debe estar corriendo en `http://localhost:3000`
2. El frontend debe mostrar la lista de productos
3. Al agregar productos desde el frontend, se guardan automáticamente en `productos.json`

## 🛠️ Solución de Problemas
- Si el frontend no carga datos, verifica que el backend esté corriendo
- Si hay errores de CORS, asegúrate de que el backend tenga `cors` instalado
- Para reinstalar dependencias: `npm install` en la carpeta backend
