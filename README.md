# Aurum Shop 🛍️

E-commerce SPA desarrollada con **React + Vite + Firebase (Firestore)**.

## Tecnologías

- **React 18** — componentes funcionales, hooks (`useState`, `useEffect`, `useContext`, `useParams`)
- **React Router v6** — navegación SPA sin recargas
- **Context API** — estado global del carrito (`CartContext`)
- **Firebase Firestore** — base de datos en la nube para productos y órdenes
- **CSS Custom Properties** — sistema de diseño con variables
- **Google Fonts** — Playfair Display + DM Sans

## Estructura de carpetas

```
src/
├── components/
│   ├── NavBar/
│   │   ├── NavBar.jsx        # Barra de navegación con links por categoría
│   │   └── CartWidget.jsx    # Ícono del carrito con badge de cantidad
│   ├── Items/
│   │   ├── ItemListContainer.jsx   # Contenedor: fetch de productos por categoría
│   │   ├── ItemList.jsx            # Presentacional: grilla de productos
│   │   ├── Item.jsx                # Presentacional: card de producto
│   │   ├── ItemDetailContainer.jsx # Contenedor: fetch de producto individual
│   │   ├── ItemDetail.jsx          # Presentacional: vista detallada
│   │   └── ItemCount.jsx           # Control de cantidad con validación de stock
│   ├── Cart/
│   │   ├── Cart.jsx          # Página del carrito con resumen y total
│   │   └── CartItem.jsx      # Fila individual de producto en el carrito
│   └── Checkout/
│       └── CheckoutForm.jsx  # Formulario de compra + confirmación de orden
├── context/
│   └── CartContext.jsx       # Estado global del carrito (add, remove, clear, totals)
├── firebase/
│   ├── config.js             # Inicialización de Firebase
│   └── seed.js               # Script para poblar productos en Firestore
├── App.jsx                   # Router principal con todas las rutas
├── main.jsx                  # Entry point
└── index.css                 # Estilos globales y variables CSS
```

## Rutas

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | ItemListContainer | Todos los productos |
| `/category/:categoryId` | ItemListContainer | Filtrado por categoría |
| `/item/:itemId` | ItemDetailContainer | Detalle de producto |
| `/cart` | Cart | Carrito de compras |
| `/checkout` | CheckoutForm | Formulario de compra |

## Configuración y Setup

### 1. Clonar e instalar

```bash
git clone <repo-url>
cd aurum-shop
npm install
```

### 2. Configurar Firebase

1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilitar **Firestore Database** en modo producción o test
3. Registrar una **app web** y copiar las credenciales
4. Crear archivo `.env` basado en `.env.example`:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 3. Poblar productos (seed)

En `src/App.jsx`, agregar temporalmente en el componente App:

```jsx
import { seedProducts } from './firebase/seed';
import { useEffect } from 'react';

// Dentro del componente App, UNA sola vez:
useEffect(() => { seedProducts(); }, []);
```

Ejecutar la app una vez, verificar en Firestore que los productos se crearon, y **remover** el llamado.

### 4. Correr la app

```bash
npm run dev
```

## Funcionalidades

- ✅ Catálogo dinámico con filtrado por categoría
- ✅ Vista de detalle con selector de cantidad y validación de stock
- ✅ Ocultamiento del `ItemCount` tras agregar al carrito
- ✅ Carrito global persistente en contexto con totales y subtotales
- ✅ Formulario de checkout con validación de campos
- ✅ Descuento de stock en Firestore al confirmar compra
- ✅ Generación de orden en Firestore con ID único
- ✅ Feedback visual al usuario (loader, carrito vacío, sin stock, orden confirmada)
- ✅ Navegación SPA con React Router

## Colecciones en Firestore

### `products`
```
{
  title: string,
  price: number,
  stock: number,
  category: string,    // "relojes" | "joyeria" | "accesorios"
  description: string,
  image: string        // URL de imagen
}
```

### `orders`
```
{
  buyer: { name, email, phone },
  items: [{ id, title, quantity, price }],
  total: number,
  date: Timestamp,
  status: "generada"
}
```

## Deploy

### Vercel
```bash
npm run build
# Subir carpeta dist o conectar repositorio en vercel.com
```

Asegurarse de configurar las variables de entorno `VITE_*` en el panel de Vercel.
