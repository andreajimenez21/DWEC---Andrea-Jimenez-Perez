# Práctica Unidad 4 - Escape Room: La Casa Encantada

Juego de escape con tres salas cerradas. Cada sala se abre resolviendo un enigma.
Se pasa de una pantalla a otra con `window.location.href` y, si se acaban los intentos,
la sala se recarga con `window.location.reload()`.

## Salas

- **Sala 1 - El cofre del sótano** (`sala1.html`, `js/sala1.js`)
  Objeto `cofre` con propiedades de tipos simples, un objeto anidado (`cerradura`),
  métodos y clonación con `Object.assign`.

- **Sala 2 - La biblioteca maldita** (`sala2.html`, `js/sala2.js`)
  Pistas guardadas en un `Map` y libros leídos en un `Set`. Uso de métodos de arrays
  (`map`, `filter`, `sort`, `join`), operador spread, desestructuración y `Array.from`.

- **Sala 3 - El desván de los fantasmas** (`sala3.html`, `js/sala3.js`)
  Clases `Fantasma` y `Espectro` (herencia, propiedades y métodos privados y estáticos)
  guardadas en módulos dentro de `js/clases`. Control de excepciones con `try...catch`.

## Cómo jugar

Abrir `index.html` con Live Server (los módulos de la sala 3 no funcionan abriendo el archivo directamente).
