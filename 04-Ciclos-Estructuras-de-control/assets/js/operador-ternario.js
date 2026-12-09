const dia = 1;
const horaActual =8;

let horaApertura;
let mensaje;

// la manera tradicional de hacerlo seria con un if-else
// if (dia === 0 || dia === 6)
// if ([0,6].includes(dia)) {
//     console.log('Fin de semana')
//     horaApertura = 9;
// } else {
//     console.log('Semana')
//     horaApertura = 10;
// }

// Con operador ternario
horaApertura = ([0,6].includes(dia) ? 9 : 11)

const tipoDia = ((horaActual >= horaApertura) ? 'Esta abiertto' : 'Esta cerrado');


// if (horaActual >= horaApertura){
//     mensaje = ('Esta abierto');
// } else {
//     mensaje = (`Esta cerrado, hoy abrimos a las ${horaApertura} am`);
// }
console.log({horaApertura,tipoDia});
