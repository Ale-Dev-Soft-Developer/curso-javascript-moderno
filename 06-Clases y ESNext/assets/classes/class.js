

class Persona{

     static _conteo = 0;
    
    static get getConteo() {
        return 'Cantidad de instancias: ' + Persona._conteo
    }

    static mensaje() {
        console.log(`Hola a todos soy un metodo statico`);
    }

    nombre = '';
    codigo = '';
    frase = '' ;

    constructor(nombre = 'Sin nombre', codigo = 'sin codigo', frase = 'sin frase') {

        this.codigo = codigo
        this.nombre = nombre
        this.frase = frase

        Persona._conteo++;
    }

    // SETS && GETS
    // Buena practica es colocar los sett and getters despues del constructor y antes de los metodos.
    set setComidaFavorita(comida) {
        this.comida = comida.toUpperCase();
    }

    get getComidaFavorita() {
        return `La comida favorita de ${this.nombre} es: ${this.comida}`;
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

console.log( saludo2);

saludo.quienSoy();
saludo2.quienSoy();

saludo.miFrase();
saludo2.miFrase();

saludo.setComidaFavorita = 'Pastel de Choclo';

saludo.quienSoy();
console.log( saludo);
console.log(saludo.getComidaFavorita);

// Persona._conteo = 2;
console.log('Conteo statico', Persona._conteo);
console.log(Persona.getConteo);
Persona.mensaje()

Persona.propiedadExterna = 'Hola que tal'
console.log(Persona.propiedadExterna);
console.log(Persona);




