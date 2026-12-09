const regresaTrue = () => {
    console.log('Si funciona');
    return true;
};

const regresaFalse = () => {
    console.log('No funciona');
    return false;
}

console.log('=====================');
console.warn('Not a la negacion');
console.log(true);
console.log(!true);
console.log(!false);
console.log(false)


console.log('=====================');
console.log(!regresaTrue()); // !true = false
console.log(!regresaFalse()); // !false = true


console.log('=====================');
console.warn('And'); // true solo si todos los valores son true
console.log(true && true); // true
console.log(true && false); // false

console.log('=====================');
// una vez que encuentra un false,
// no evalua el resto de las condiciones.
// Util para ejecutar funciones de manera condicional.
console.log(regresaFalse() && regresaTrue());
console.log(regresaTrue() && regresaFalse());

console.log('=====================');

console.warn('Or'); // true si al menos uno de los valores es true
console.log(true || true); // true
console.log(true || false); // true
console.log(false || false); // false

console.log(regresaTrue() || regresaFalse());

console.log('=====================');
console.warn('Asignaciones');
const soyUndefined = undefined;
const soyNull = null;
const soyFalso = false;

// se asigna el primer valor verdadero que encuentre, 
// si no encuentra ninguno, asigna el ultimo valor.
const a1 = true && 'Hola Mundo' && 150;
const a2 = 'Hola' && 'Mundo' && soyFalso && true;
const a3 = soyFalso || 'Ya no soy falso';
const a4 = soyFalso || soyUndefined || soyNull || 'Ya no soy falso de nuevo';
const a5 = soyFalso || soyUndefined || regresaTrue() || 'Ya no soy falso de nuevo';

console.log({a1, a2, a3, a4,a5});

// en sintesis, esto se hace asi:
if( true && false ) {
    console.log('Si los dos valores son true, haz esto')
} else {
    console.log('Si uno de los dos valores no es true, ejecuta esto')
}

if( true || false ) {
    console.log('Si uno de los dos valores es true, ejecuta esto')
} else {
    console.log('Si ninguno de los dos valores es true, haz otra cosa')
}