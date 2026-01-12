# Cooperativa Tecnologica Martin Fierro

Sitio web de la Cooperativa Tecnologica Martin Fierro, desarrollado con React y estilo Neo-Brutalista.

## Tecnologias

- **React 18** - Biblioteca UI
- **Vite** - Build tool
- **React Router** - Navegacion SPA
- **Tailwind CSS** - Estilos
- **Context API** - Estado global (carrito)

## Instalacion

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/martin-fierro-coop.git

# Entrar al directorio
cd martin-fierro-coop

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## Scripts disponibles

| Comando | Descripcion |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Genera build de produccion |
| `npm run preview` | Previsualiza build de produccion |

## Estructura del proyecto

```
src/
├── components/
│   ├── ui/          # Button, Badge, ServiceCard
│   ├── layout/      # Navbar, Footer, Layout
│   └── cart/        # CartDrawer, CartItem
├── context/         # CartContext (estado del carrito)
├── data/            # Datos de servicios
├── pages/           # Home, Services, About, Contact, Checkout
├── App.jsx          # Rutas
└── main.jsx         # Entry point
```

## Caracteristicas

- Diseno Neo-Brutalista responsivo
- Carrito de compras con persistencia en localStorage
- Navegacion SPA
- Formulario de contacto
- Catalogo de servicios

## Licencia

MIT
