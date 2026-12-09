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

