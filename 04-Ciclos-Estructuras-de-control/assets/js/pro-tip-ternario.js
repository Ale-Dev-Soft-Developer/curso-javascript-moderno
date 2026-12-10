
const elMayor = (a,b) => (a > b) ? a : b;

const tieneMemnbresia = (miembro) => (miembro) ? '2 Dolares' : '10 Dolares';


console.log(elMayor(15,20));
console.log(tieneMemnbresia(true)); // 2 dolares
console.log(tieneMemnbresia(false)); // 10 dolares

const amigo = false;
const amigosArr = [
    'Peter',
    'Tony',
    'Dr. Strange',
    // Si la constante 'amigo' esta en true entonces imprime Thor
    // De lo contario imprime Loki
    amigo ? 'Thor' : 'Loki'
]

console.log(amigosArr);

// Operador Ternario "anidado"
const nota = 70;
const resultado = nota >= 65 ? 'Aprobadisimo y con honores'
                : nota >= 60 ? 'Aprobado con honores'
                : nota >= 55 ? 'Aprobado sin honores'
                : nota >= 40 ? 'Aprobado a duras penas'
                :              'Reprobado';

console.log(resultado);



// const enemigo = false;
// const enemigos = [
//     'Venom',
//     'Lex luthor',
//     'Hombre Arena',
//     enemigo ? 'Bowser' : 'No hay otro enemigo'
// ]

// console.log(enemigos);
