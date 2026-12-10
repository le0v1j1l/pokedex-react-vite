# Pokédex Stellar

Aplicación SPA desarrollada con React + Vite. Permite explorar Pokémon, buscar por nombre o número, filtrar por tipo, consultar detalles y guardar favoritos.

## Requisitos
- Node.js 18 o superior
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abre la dirección que indique Vite (normalmente http://localhost:5173).

## Generar versión de producción
```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages
1. Crea un repositorio llamado `pokedex-react-vite` en GitHub.
2. Sube el contenido de esta carpeta al repositorio.
3. Verifica que `base` en `vite.config.js` coincida con el nombre del repositorio.
4. Ejecuta:
```bash
npm install
npm run deploy
```
5. En GitHub entra a **Settings → Pages** y selecciona la rama `gh-pages` como origen si no se habilitó automáticamente.
6. El sitio quedará en `https://TU-USUARIO.github.io/pokedex-react-vite/`.

## API
Los datos se obtienen desde la PokéAPI pública: https://pokeapi.co/
