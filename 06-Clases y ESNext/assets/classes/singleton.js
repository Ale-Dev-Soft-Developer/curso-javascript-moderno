

class Singleton {

    static instancia; // undefined
    nombre = '';

    constructor(nombre = '') {
        
        if  ( !!Singleton.instancia ) {
            return Singleton.instancia;
        };

        Singleton.instancia = this;
        this.nombre = nombre;

        // return this;

    };
};


const instancia1 = new Singleton('Alejandro');
const instancia2 = new Singleton('Spider-man');
const instancia3 = new Singleton('Iron-Man');

console.log(instancia1);

console.log(`El nombre de la primera instancia es: ${instancia1.nombre}`);
console.log(`El nombre de la primera instancia es: ${instancia2.nombre}`);
console.log(`El nombre de la primera instancia es: ${instancia3.nombre}`);