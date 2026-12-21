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

class Heroe extends Persona {
    
    clan = 'sin clan';

     constructor(nombre,codigo,frase) {
        super(nombre,codigo,frase);
        this.clan = 'Los Vengadores'
     }

    quienSoy() {
        console.log(`Soy ${this.nombre}, del clan de ${this.clan}`);
    //super es para llamar el metodo de la clase padre
        super.quienSoy();
    }
}


// const spiderMan = new Persona('Peter Parker', 'Spider-Man', 'Tu buen amigo el hombre arania');
// const ironMan = new Persona('Tony Stark', 'Iron-Man', 'Yo soy');
const spider = new Heroe('Peter Parker', 'Spider-Man', 'Tu buen amigo el hombre arania');
console.log(spider);
spider.quienSoy()
