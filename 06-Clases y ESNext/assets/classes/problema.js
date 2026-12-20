
// Forma antigua de escribir datos.
const ale = {
    nombre: 'Alejandro',
    edad: 25,
    
    imprimir() {
        console.log(`Nombre: ${this.nombre} y la edad es de: ${this.edad} años`);
     }
};

const pame = {
    nombre: 'Pamela',
    edad: 24,
    imprimir() {
        console.log(`Nombre: ${this.nombre} y la edad es de: ${this.edad} años`);
     }
};

ale.imprimir();
pame.imprimir();



// Despues se uso esta forma: 
function Persona(nombre,edad) {
    console.log('Se ejecuto esta linea');    

    this.nombre = nombre
    this.edad = edad
    this.imprimir = function() {
        console.log(`Nombre: ${this.nombre} y la edad es de: ${this.edad} años`);
     }
};

const maria = new Persona('Maria', 18)
const pamela = new Persona('Pamela', 25)
console.log(maria);
console.log(pamela);