

class Rectangulo {
    
    // #area es privada
    #area = 0;

    constructor(base = 0, altura = 0){
        this.base = base;
        this.altura = altura;

        this.#area = base * altura;
    };

};

const rectangulo = new Rectangulo(10,15)
console.log(rectangulo);
// esto provoca un error porque area fue mencionado como privado
rectangulo.#area = 100;
console.log(rectangulo);