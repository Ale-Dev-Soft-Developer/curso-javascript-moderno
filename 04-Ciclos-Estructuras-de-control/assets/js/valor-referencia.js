


let a = 10;
let b = a
a = 30;

console.log({a,b});

let juan = {nombre: 'Juan'};
let ana = {juan};
 ana.nombre = 'Ana';

console.log({juan,ana});

// En este caso, se hace una copia del objeto juan, y se asigna a la variable ana
// Entonces, cuando se cambia el nombre de ana, no se afecta el objeto juan
//  se hace con el operador spread {...objeto}
const cambiaNombre = ({...persona}) => {
    persona.nombre = 'Tony';
    return persona;
}

let peter = {nombre: 'Peter'};
let tony = cambiaNombre(peter);

console.log({peter,tony});

// Arreglos
// En este caso, se hace una copia del arreglo frutas, y se asigna a la variable otrasFrutas
// Entonces, cuando se agrega un elemento a otrasFrutas, no se afecta el arreglo frutas
//  se hace con el operador spread [...arreglo]
const frutas = ['Manzana','Pera','Piña'];

const otrasFrutas = [...frutas];
const otrasFrutas2 = [...frutas];

function sum(x,y,z) {return x+y+z;};

const numeros = [1,2,3];

console.log(sum(...numeros));


// En este caso, se hace una copia del arreglo numeros, y se asigna a la variable otrasNumeros
// Entonces, cuando se agrega un elemento a otrasNumeros, no se afecta el arreglo numeros
//  se hace con el operador spread [...arreglo]
const otrasNumeros = [...numeros];
function sumarTodo(...numeros1) {   // junta todo lo que llegue en un arreglo
  return numeros1.reduce((a, b) => a + b, 0);
}
console.log(sumarTodo(1, 2, 3, 4)); 


// medir el tiempo que tarda en hacer una copia de un arreglo con slice y con spread
// Spride es mucho mas rapido que slice, pero slice es mas compatible con navegadores antiguos
console.time('Slice');
const otrasFrutas3 = frutas.slice(); // hace una copia del arreglo frutas
console.timeEnd('Slice');

console.time('Spread');
const otrasFrutas1 = [...frutas]; // hace una copia del arreglo frutas
console.timeEnd('Spread');

otrasFrutas.push('Mango');

console.table({otrasFrutas, frutas});