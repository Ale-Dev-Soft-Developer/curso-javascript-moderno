
function crearPersona(nombre,apellido) {
    return {
        nombre:nombre,
        apellido:apellido
    }
};

const persona1 = crearPersona('Fernando','Herrera');
console.log("Nombre:",persona1.nombre ,"Apellido:",persona1.apellido);

function imprimeArgumentos(){
    console.log(persona1);
};

const imprimeArgumentos2 = (edad,...args) => {
    return args;
};

// Crear constantes a partir del arreglo que retorna la función imprimeArgumentos2
const [casado, vivo, nombre, saludo] = imprimeArgumentos2(10,true,false,'Fernando','Hola');
console.log({casado,vivo,nombre,saludo});

// Crear constantes a partir del objeto que retorna la función crearPersona, cambiando el nombre de la constante apellido a nuevoApellido
const {apellido: nuevoApellido} = crearPersona('Fernando','Herrera');
console.log({nuevoApellido});


const tony = {
    nombre: 'Tony Stark',
    codeName: 'Ironman',
    vivo: false,
    // edad: 40,
    trajes: ['Mark I','Mark V','Hulkbuster'],
};

// se puede desestructurar directamente en los parámetros de la función,
// y se puede asignar un valor por defecto a la propiedad edad
// entonces si no se pasa la propiedad edad, se asigna el valor por defecto 'No se menciona'
// que funcion mas practica.
const imprimePropiedades = ({nombre,codeName,vivo,edad='No se menciona',trajes}) => {
    console.log({nombre});
    console.log({codeName});
    console.log({vivo});
    console.log({edad});
    console.log({trajes});
};

imprimePropiedades(tony);
