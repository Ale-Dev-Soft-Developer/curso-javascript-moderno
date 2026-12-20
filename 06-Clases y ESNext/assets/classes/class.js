

class Persona{

    nombre = '';
    codigo = '';
    frase = '' ;

    constructor(nombre = 'Sin nombre', codigo = 'sin codigo', frase = 'sin frase') {
        this.codigo = codigo
        this.nombre = nombre
        this.frase = frase
    }

    quienSoy() {
        console.log(`Soy ${this.nombre}, pero me dicen ${this.codigo} y mi frase es: ${this.frase}`);
        
    }

    miFrase() {
        this.quienSoy();
        console.log(`${this.codigo} dice: ${this.frase}`);
    }

};


const saludo = new Persona('Alejandro', 'Jano', 'Queri toh');
const saludo2 = new Persona('Pamela', 'Pame', 'NOO CREEO');

console.log( saludo);
console.log( saludo2);

saludo.quienSoy();
saludo2.quienSoy();

saludo.miFrase();
saludo2.miFrase();