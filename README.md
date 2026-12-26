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
| [05 - Laboratorio: Blackjack](05-Laboratorio-Blackjack) | Primer proyecto práctico: un juego de Blackjack en el navegador, optimizado con el patrón módulo y minificado | ✅ Completada |
| [06 - Clases y ESNext](06-Clases%20y%20ESNext) | Clases, `get` / `set`, miembros estáticos, herencia, propiedades privadas y patrón Singleton | ✅ Completada |
| [07 - Vite](07-Vite-app) | Primer proyecto con Vite: servidor de desarrollo, estructura del proyecto y build | ✅ Completada |
| [08 - Callbacks, promesas y async](08-callbacks-promesas-generadores) | Variables de entorno, callbacks, promesas, `Promise.all`, `Promise.race` y `async / await` | 🚧 En curso |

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

Primer proyecto práctico del curso: un Blackjack que se juega contra la computadora, directamente en el navegador.

**Cómo se juega**

- **Pedir carta:** sacas una carta de la baraja y se suma su valor a tu puntaje.
- **Detener:** terminas tu turno y juega la computadora, que pide cartas hasta igualar o superar tu puntaje.
- Si llegas a 21 o te pasas, tu turno termina automáticamente.
- Al final, un `alert` anuncia el resultado: ganas, pierdes o empatas.
- **Nuevo juego:** reinicia la baraja, los puntos, la mesa y los botones sin recargar la página.

**Qué practiqué**

- Crear y barajar una baraja de 52 cartas con ciclos anidados y `_.shuffle` de [Underscore.js](https://underscorejs.org/).
- Calcular el valor de cada carta con `substring`, `isNaN` y un ternario anidado (A = 11; J, Q y K = 10).
- Manipular el DOM: `querySelector`, `querySelectorAll`, `createElement`, `classList.add`, `append`, `innerText` e `innerHTML`.
- Manejar eventos con `addEventListener` y activar o desactivar botones con `disabled`.
- Controlar el turno de la computadora con `do...while` y decidir el ganador una sola vez, al terminar la partida.
- Usar `setTimeout` para que las cartas se dibujen antes de que aparezca el `alert`.
- **Refactorizar** el código: un arreglo `puntosJugadores` en vez de una variable por jugador, funciones reutilizables (`acumularPuntos`, `crearCarta`) y desestructuración para leer los puntajes.
- Encapsular todo con el **patrón módulo** (una función autoinvocada con `"use strict"`), para que el juego no se pueda manipular desde la consola del navegador. Solo se expone `nuevoJuego()`.
- **Minificar** el código final para producción.

| Archivo | Contenido |
|---------|-----------|
| [index.html](05-Laboratorio-Blackjack/index.html) | Estructura del juego con Bootstrap: botones (Nuevo juego, Pedir carta, Detener) y áreas de cartas |
| [styles.css](05-Laboratorio-Blackjack/assets/css/styles.css) | Mesa verde, título y cartas superpuestas |
| [juegoCodigoRefactorizado.js](05-Laboratorio-Blackjack/assets/js/juegoCodigoRefactorizado.js) | Código fuente del juego, refactorizado y con patrón módulo |
| [juegoCodigoRefactorizado-min.js](05-Laboratorio-Blackjack/assets/js/juegoCodigoRefactorizado-min.js) | Versión minificada que carga el `index.html` |

### 06 - Clases y ESNext

| Archivo | Qué practica |
|---------|--------------|
| [problema.js](06-Clases%20y%20ESNext/assets/classes/problema.js) | Cómo se creaban "clases" antes: objetos repetidos y funciones constructoras con `new` |
| [class.js](06-Clases%20y%20ESNext/assets/classes/class.js) | Clases, `constructor`, propiedades, métodos, `get` / `set` y miembros `static` (contador de instancias) |
| [sub-classes.js](06-Clases%20y%20ESNext/assets/classes/sub-classes.js) | Herencia con `extends`, `super()` en el constructor y sobrescritura de métodos con `super.metodo()` |
| [esnext.js](06-Clases%20y%20ESNext/assets/classes/esnext.js) | Propiedades privadas con `#` |
| [singleton.js](06-Clases%20y%20ESNext/assets/classes/singleton.js) | Patrón Singleton: una clase que siempre devuelve la misma instancia |
| [constructores-multiples.js](06-Clases%20y%20ESNext/assets/classes/constructores-multiples.js) | Método estático `porObjeto()` para crear instancias a partir de un objeto |

### 07 - Vite

Primer proyecto creado con [Vite](https://vite.dev/): servidor de desarrollo con recarga automática, módulos con `import` / `export`, carpeta `public/` para archivos estáticos y `npm run build` para generar la versión de producción.

| Archivo | Contenido |
|---------|-----------|
| [index.html](07-Vite-app/index.html) | Página principal que carga `/src/main.js` como módulo |
| [main.js](07-Vite-app/src/main.js) | Punto de entrada de la aplicación |
| [package.json](07-Vite-app/package.json) | Dependencias y scripts (`dev`, `build`, `preview`) |

### 08 - Callbacks, promesas y async

Proyecto con Vite donde cada concepto es un **componente** en `src/concepts/` que se activa desde `main.js`.

| Archivo | Qué practica |
|---------|--------------|
| [01-environments.js](08-callbacks-promesas-generadores/src/concepts/01-environments.js) | Variables de entorno con `import.meta.env` y archivos `.env` (ver [.env.template](08-callbacks-promesas-generadores/.env.template)) |
| [02-callbacks.js](08-callbacks-promesas-generadores/src/concepts/02-callbacks.js) | Callbacks, manejo de errores con el patrón `(error, resultado)` y callbacks anidados |
| [03-promises.js](08-callbacks-promesas-generadores/src/concepts/03-promises.js) | Crear promesas con `resolve` / `reject`, `.then` / `.catch`, evitar el "promise hell" encadenando y `Promise.all` |
| [04-promise-race.js](08-callbacks-promesas-generadores/src/concepts/04-promise-race.js) | `Promise.race`: quedarse con la primera promesa que se resuelve |
| [05-async.js](08-callbacks-promesas-generadores/src/concepts/05-async.js) | Funciones `async`: devuelven una promesa automáticamente y `throw` la rechaza |
| [06-async-await.js](08-callbacks-promesas-generadores/src/concepts/06-async-await.js) | `await` para esperar promesas una tras otra, combinado con desestructuración |
| [heroes.js](08-callbacks-promesas-generadores/src/data/heroes.js) | Datos de prueba: arreglo de héroes usado en los ejercicios |

---

## ¿Cómo ver los ejercicios?

**Secciones 01 a 06:** cada `index.html` carga un script a la vez. Para cambiar de ejercicio, deja sin comentar la línea `<script>` del archivo que quieras ver y comenta las demás. Abre el `index.html` en el navegador y revisa la consola con **F12** (o **Cmd + Option + I** en Mac). En la sección 05 el juego se ve directamente en la página.

**Secciones 07 y 08 (Vite):** necesitas [Node.js](https://nodejs.org/). Desde la carpeta de la sección:

```bash
npm install     # instala las dependencias (solo la primera vez)
npm run dev     # levanta el servidor de desarrollo
```

Abre la dirección que aparece en la terminal (normalmente `http://localhost:5173`). En la sección 08, para cambiar de ejercicio, descomenta en `src/main.js` el componente que quieras ver. Si un ejercicio usa variables de entorno, copia `.env.template` como `.env` y completa los valores.

## Autor

**Alejandro Gutiérrez Bustamante**, estudiante de Analista Programador (INACAP).

> Este repositorio contiene solo el código que escribí siguiendo el curso. El material del curso pertenece a su autor.
