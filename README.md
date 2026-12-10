# Curso JavaScript Moderno 🟨

Mis apuntes y ejercicios del curso **JavaScript Moderno: Guía para dominar el lenguaje**, de Fernando Herrera (Udemy).

Voy subiendo el código a medida que avanzo en el curso. Cada carpeta corresponde a una sección y funciona por sí sola.

## Avance

| Sección | Tema | Estado |
|---------|------|--------|
| [01 - Introducción](01-Introduccion) | Primer script, variables con `let` y `const`, y estilos en la consola | ✅ Completada |
| [02 - Introducción a JS y la consola](02-Introduccion-JS-Y-Consola) | `alert`, `prompt`, `confirm` y `console.table` | ✅ Completada |
| [03 - Fundamentos de JavaScript](03-Fundamentos-JS) | Tipos primitivos, arreglos, objetos literales, funciones y desestructuración | ✅ Completada |
| [04 - Ciclos y estructuras de control](04-Ciclos-Estructuras-de-control) | Valor vs. referencia, spread y rest, `if / else`, lógica booleana, ternarios, `switch` y ciclos | ✅ Completada |
| [05 - Laboratorio: Blackjack](05-Laboratorio-Blackjack) | Primer proyecto práctico: un juego de Blackjack en el navegador | 🚧 En curso |

---

### 01 - Introducción

| Archivo | Qué practica |
|---------|--------------|
| [app.js](01-Introduccion/assets/js/app.js) | Declarar varias variables en una línea, concatenar strings y dar estilo a la consola con `%c` |

### 02 - Introducción a JS y la consola

| Archivo | Qué practica |
|---------|--------------|
| [alerts.js](02-Introduccion-JS-Y-Consola/assets/js/alerts.js) | Interactuar con el usuario con `alert`, `prompt` y `confirm` |
| [app.js](02-Introduccion-JS-Y-Consola/assets/js/app.js) | Mostrar variables en forma de tabla con `console.table` |

### 03 - Fundamentos de JavaScript

| Archivo | Qué practica |
|---------|--------------|
| [primitivos.js](03-Fundamentos-JS/assets/js/primitivos.js) | Tipos primitivos (string, boolean, number, undefined, null, symbol) y `typeof` |
| [palabras-reservadas.js](03-Fundamentos-JS/assets/js/palabras-reservadas.js) | Palabras reservadas, nombres válidos de variables y convenciones `camelCase` / `UpperCamelCase` |
| [arreglos.js](03-Fundamentos-JS/assets/js/arreglos.js) | Crear arreglos, arreglos con distintos tipos de datos y acceso a arreglos anidados |
| [arreglos2.js](03-Fundamentos-JS/assets/js/arreglos2.js) | `length`, `forEach`, `push`, `unshift`, `pop`, `splice` e `indexOf` |
| [obejto-literal.js](03-Fundamentos-JS/assets/js/obejto-literal.js) | Objetos literales: acceso con punto y corchetes, `delete`, `Object.entries`, `Object.freeze`, `Object.getOwnPropertyNames` y `Object.values` |
| [funciones.js](03-Fundamentos-JS/assets/js/funciones.js) | Funciones tradicionales y funciones flecha, `return` implícito y `Math.random()` |
| [protip-retorno.js](03-Fundamentos-JS/assets/js/protip-retorno.js) | Funciones que retornan objetos, parámetro rest, desestructuración de arreglos y objetos (con renombre y valores por defecto) |

### 04 - Ciclos y estructuras de control

| Archivo | Qué practica |
|---------|--------------|
| [valor-referencia.js](04-Ciclos-Estructuras-de-control/assets/js/valor-referencia.js) | Paso por valor vs. por referencia, copiar con spread (`[...arr]`, `{...obj}`), parámetro rest y `slice` vs. spread medido con `console.time` |
| [if-else.js](04-Ciclos-Estructuras-de-control/assets/js/if-else.js) | `if / else if` y cómo reemplazarlos usando objetos o arreglos como tablas de búsqueda |
| [logica-booleana.js](04-Ciclos-Estructuras-de-control/assets/js/logica-booleana.js) | Operadores `!`, `&&` y `\|\|`, evaluación de cortocircuito y asignaciones con operadores lógicos |
| [operador-ternario.js](04-Ciclos-Estructuras-de-control/assets/js/operador-ternario.js) | Reemplazar un `if / else` por el operador ternario e `includes()` |
| [pro-tip-ternario.js](04-Ciclos-Estructuras-de-control/assets/js/pro-tip-ternario.js) | Ternarios en funciones flecha, dentro de arreglos y ternarios encadenados |
| [switch.js](04-Ciclos-Estructuras-de-control/assets/js/switch.js) | `switch`, `case`, `break` y `default` |
| [while-do-while.js](04-Ciclos-Estructuras-de-control/assets/js/while-do-while.js) | Ciclos `while` y `do...while` |
| [for.js](04-Ciclos-Estructuras-de-control/assets/js/for.js) | `for` tradicional, `for...in` y `for...of` |

### 05 - Laboratorio: Blackjack 🃏

Primer proyecto de la sección práctica: un Blackjack que se juega contra la computadora.

| Archivo | Contenido |
|---------|-----------|
| [index.html](05-Laboratorio-Blackjack/index.html) | Estructura del juego con Bootstrap: botones (Nuevo juego, Pedir carta, Detener) y áreas de cartas del jugador y la computadora |
| [styles.css](05-Laboratorio-Blackjack/assets/css/styles.css) | Mesa verde, título y cartas superpuestas |
| [juego.js](05-Laboratorio-Blackjack/assets/js/juego.js) | Lógica del juego (en desarrollo) |

---

## ¿Cómo ver los ejercicios?

En las secciones 01 a 04, cada `index.html` carga un script a la vez. Para cambiar de ejercicio, deja sin comentar la línea `<script>` del archivo que quieras ver y comenta las demás.

Abre el `index.html` en el navegador y revisa la consola con **F12** (o **Cmd + Option + I** en Mac) para ver los resultados.

En la sección 05 basta con abrir el `index.html`: el juego se ve directamente en la página.

## Autor

**Alejandro Gutiérrez Bustamante**, estudiante de Analista Programador (INACAP).

> Este repositorio contiene solo el código que escribí siguiendo el curso. El material del curso pertenece a su autor.
