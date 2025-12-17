# Rick and Morty Character Viewer

Aplicación web para listar personajes de Rick and Morty utilizando la API pública de [rickandmortyapi.com](https://rickandmortyapi.com).

## 🚀 Cómo correr el proyecto

### Requisitos previos
- Node.js 18+
- npm o yarn

### Instalación

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

El proyecto estará disponible en `http://localhost:3000`

### Comandos disponibles

```bash
npm run dev          # Ejecutar en desarrollo
npm run build        # Construir para producción
npm run preview      # Vista previa de producción
npm run test         # Ejecutar tests
```

## 🏗️ Decisiones técnicas

### Stack principal
- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Zustand**
- **Vitest + Testing Library**

### Arquitectura

```
src/
├── components/      # Componentes reutilizables (Button, Input, Table, Modal)
├── pages/          # Vistas principales (List, Detail)
├── store/          # Zustand stores (characters, location, modal)
├── services/       # API calls
├── types/          # Tipos TypeScript
└── test/           # Configuración de tests
```

### Decisiones clave

1. **Zustand**: Menos boilerplate, más simple con la ventaja de tener un estructura centralizada
2. **Componentes genéricos**: Creacion de componentes reutilizables como `Table` o `Modal`
3. **Tailwind**: Para un desarrollo mas rápido para maquetación

## 🔧 Qué mejorarías con más tiempo

- Realizar tests faltantes
- Tests E2E con Playwright para validar flujo completo
- Implementacion de múltiples filtros
- Implementacion de composition pattern para mayor flexibilidad y desacoplamiento de componentes
- Implementacion de React Router Dom para manejar navegación
- Implementacion de Axios para aprovechar interceptores y centralizar la configuracion de las peticiones


## ✨ Características implementadas

✅ Listado de personajes con paginación
✅ Filtros por nombre y status
✅ Vista de detalle con información de ubicación
✅ Estados de carga, error y vacío
✅ Responsive design
✅ Accesibilidad (ARIA labels, keyboard navigation)
✅ Lazy loading de componentes
✅ Tests unitarios básicos

## 📝 Notas

- Los filtros aplican en tiempo real
- La paginación es manejada por la API
