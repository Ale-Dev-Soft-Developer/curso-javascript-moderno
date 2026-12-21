

class Persona {

    // este metodo saca la info que viene de un objeto y lo devuelve en el return
    static porObjeto({nombre,apellido,pais}) {
        return new Persona(nombre,apellido,pais);
    }
    
    constructor(nombre, apellido, pais) {
    this.nombre = nombre
    this.apellido = apellido
    this.pais = pais
    };


    getInfo() {
        console.log(`info: ${this.nombre}, ${this.apellido}, ${this.pais} `);
    };
};

const nombre1 = 'Anakin',
      apeliido1 = 'Skywalker',
      pais1 = 'Tatooine'

//llega este objeto
const ale = {
    nombre: 'Alejandro',
    apellido: 'Gutierrez',
    pais:'Chile'
}

const persona1 = new Persona(nombre1,apeliido1,pais1)
const persona2 = Persona.porObjeto(ale);

persona1.getInfo();
persona2.getInfo();
