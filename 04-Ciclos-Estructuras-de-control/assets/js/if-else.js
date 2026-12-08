let a = 9;
let b = 8

if (a > b) {
    console.log(`${a} es mayor a ${b}`)
} else {
    console.log(`${a} es menor a ${b} `);
    
};
// console.log('Fin del programa');

const hoy = new Date();
let dia = hoy.getDay(); // 0:Domingo, 1:Lunes, 2:Martes, 3:Miercoles, 4:Jueves, 5:Viernes, 6:Sabado

console.log({dia});

if (dia === 0){
    console.log('Domingo');
}
else if (dia === 1){
    console.log('Lunes');
}
else if (dia === 2){
    console.log('Martes');
}
else if (dia === 3){
    console.log('Miercoles');
}
else if (dia === 4){
    console.log('Jueves');
}
else if (dia === 5){
    console.log('Viernes');
}
else if (dia === 6){
    console.log('Sabado');
}
else{
    console.log('Dia no valido');
}

// SIN usar if-else o switch, unicamente objetos
function diaLetras(dia) {
    const dias = {
        0: 'Domingo',
        1: 'Lunes',
        2: 'Martes',
        3: 'Miercoles',
        4: 'Jueves',
        5: 'Viernes',
        6: 'Sabado'
    };
    return dias[dia]
}

// tambien se puede hacer como un arreglo
const diasSemana2 = ['Domingo','Lunes','Martes','Miercoles','Jueves','Viernes','Sabado'];

const dia2 = 2;

// si no existe el dia, retorna 'Dia no valido'    
console.log(diaLetras(dia) || 'Dia no valido'); //Martes

// imprimiendo el dia con el arreglo
console.log(diasSemana2[5] || 'Dia no valido'); // viernes
