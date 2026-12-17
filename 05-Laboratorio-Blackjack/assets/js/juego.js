/**
 * VALORES DE LAS CARTAS
 * 2C = TWO OF CLUBS (TREBOLES)
 * 2D = TWO OF DIAMONDS (DIAMANTES)
 * 2H = TWO OF HEARTS (CORAZONES)
 * 2S = TWO OF SPADES (ESPADAS)
 */


let deck = [];

const tipos = ['C','D','H','S']
const especiales = ['A','J','Q','K']


// Variables para almacenar puntos: 
let puntosJugador = 0;
let puntosComputadora =0


// Referencias del HTML
const btnPedir = document.querySelector('#btnPedir')
const btnDetener = document.querySelector('#btnDetener')

const puntosHTML = document.querySelectorAll('small');
const divCartasJugador = document.querySelector('#jugador-cartas')
const divCartasComputadora = document.querySelector('#computadora-cartas')




// Esta funcion crea una nueva baraja
const crearDeck = () => {
    
    for(let i = 2; i <=10; i++){
        for(let tipo of tipos) {
            deck.push( i + tipo )
        }
    }
    
    for(let tipo of tipos) {
        for( let esp of especiales ) {
            deck.push( esp + tipo )
        }
    }
    
    // console.log(deck);    
    // arreglo barajeado con la libreria UNDERSCORE, metodo _.shuffle
    deck = _.shuffle(deck)
    console.log(deck);
    return deck
    
}

let barajaJugador
let barajarComputadora

const pedirCarta = () => {

    if (deck.length === 0 ){
        throw 'No hay cartas en la Baraja';
    }

    const carta = deck.pop()
    // console.log(deck);
    // console.log(carta);
    
    return carta
}


// Invocacion de funciones 

crearDeck()





// este codigo se puede simplificar.
// const valorCarta = (carta) => {

//     const valor = carta.substring(0,carta.length - 1)
//     let puntos = 0;

    
//     // metodo isNotaNumber (isNaN)
//     if ( isNaN(valor) ) {
//         console.log('No es un numero');
//         puntos = (valor === 'A') ? 11 : 10;
//         // Le digo, si es una A, entonces dale 11 puntos sino, Dale 10
//         // En blackjack la A es la unica que vale 11
//     } else {
//         console.log('Es un numero');
//         puntos = valor * 1;
//     }
//     console.log(puntos);
    
// }

const valorCarta = (carta) => {
    const valor = carta.substring(0,carta.length - 1);

    // ternario anidado
    return ( isNaN(valor) ) ?
        (valor === 'A') ? 11 : 10
        : valor * 1 
}

// Turno de la computadora

const turnoComputadora = (puntajeMinimo) => {
    
    do {const carta = pedirCarta()
    puntosComputadora = puntosComputadora + valorCarta( carta );
    puntosHTML[1].innerText = puntosComputadora;

    const imgCarta = document.createElement('img');
    imgCarta.src = `assets/cartas/${ carta }.png`;
    imgCarta.classList.add('carta');
    divCartasComputadora.append( imgCarta )

    if (puntajeMinimo > 21) {
        break;
    }


    }   while ( (puntosComputadora < puntajeMinimo) && (puntajeMinimo <= 21) );
}


const valor = valorCarta(pedirCarta());
console.log(valor);

// Evento
btnPedir.addEventListener('click', () => {
    
    const carta = pedirCarta()
    puntosJugador = puntosJugador + valorCarta( carta );
    puntosHTML[0].innerText = puntosJugador;

    const imgCarta = document.createElement('img');
    imgCarta.src = `assets/cartas/${ carta }.png`;
    imgCarta.classList.add('carta');
    divCartasJugador.append( imgCarta );

    if (puntosJugador > 21 ){
        console.warn('EL JUGADOR A PERDIDO');
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputadora(puntosJugador);
        

    } else if ( puntosJugador === 21 ) {
        console.warn('GANASTE');
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputadora(puntosJugador);
    }
})

btnDetener.addEventListener('click', () => {

    btnPedir.disabled = true;
    btnDetener.disabled = true;

    turnoComputadora(puntosJugador)

    if (puntosComputadora > 21 ){
        console.warn('LA COMPUTADORA A PERDIDO');
        btnPedir.disabled = true;
        turnoComputadora(puntosJugador);
    
    } else if ( puntosComputadora === 21 ) {
        console.warn('GANO LA COMPUTADORA')
    } else if ( puntosComputadora === puntosJugador ) {
        console.warn('HA OCURRIDO UN EMPATE')
    }
})