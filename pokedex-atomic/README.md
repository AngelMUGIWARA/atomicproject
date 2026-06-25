# Pokédex Atomic Design

Una Pokédex moderna construida con React, TypeScript y Vite, que consume la [PokeAPI](https://pokeapi.co/) oficial. Sigue la metodología **Atomic Design** para una arquitectura limpia, escalable y mantenible.

## Tecnologías

- **React 19** — UI
- **TypeScript 6** — Tipado estático
- **Vite 8** — Build tool
- **Tailwind CSS 3** — Estilos utility-first
- **Axios** — Cliente HTTP
- **React Router DOM 7** — Enrutamiento

## Atomic Design

```
src/
  app/          → Configuración global (router)
  assets/       → Recursos estáticos
  components/
    atoms/      → Componentes base: Button, Input, Badge, Spinner, PokemonImage
    molecules/  → Combinaciones: SearchBar, TypeFilter, StatBar, PokemonCard
    organisms/  → Bloques grandes: PokemonGrid, PokemonDetailPanel, Header
    templates/  → Layouts: MainLayout, PokemonListTemplate, PokemonDetailTemplate
  pages/        → Páginas que conectan hooks + templates + rutas
  services/     → Llamadas HTTP a PokeAPI
  hooks/        → Lógica de estado, loading y errores
  types/        → Interfaces TypeScript
  utils/        → Funciones auxiliares
  styles/       → CSS global
```

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
```

## Funcionalidades

- Listado de Pokémon con paginación ("Cargar más")
- Búsqueda por nombre
- Filtro por tipo (con colores por tipo)
- Vista detalle con stats, habilidades, altura, peso, experiencia base
- Diseño responsivo (móvil y escritorio)
- Estados de loading y error
- Imagen oficial de cada Pokémon
- Componentes reutilizables y tipados

## Arquitectura

Cada capa de Atomic Design tiene responsabilidades claras:

- **Atoms**: Elementos pequeños y reutilizables (Button, Input, Badge...) sin lógica de negocio.
- **Molecules**: Combinaciones simples de atoms que forman una unidad funcional (SearchBar, PokemonCard...).
- **Organisms**: Componentes grandes con lógica visual y composición de molecules (PokemonGrid, Header...).
- **Templates**: Definen la estructura de la página sin estado ni lógica de negocio.
- **Pages**: Conectan hooks (datos/estado), templates (UI) y rutas.

Los **hooks** encapsulan toda la lógica de fetching, estados de carga/error y filtrado. Los **servicios** centralizan las llamadas HTTP a la PokeAPI con Axios.
