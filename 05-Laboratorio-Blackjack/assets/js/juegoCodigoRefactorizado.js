/**
 * VALORES DE LAS CARTAS
 * 2C = TWO OF CLUBS (TREBOLES)
 * 2D = TWO OF DIAMONDS (DIAMANTES)
 * 2H = TWO OF HEARTS (CORAZONES)
 * 2S = TWO OF SPADES (ESPADAS)
 */
const miModulo = (() => {

    "use strict"

    // ==================== VARIABLES ====================

    let deck = [];
    const tipos = ['C', 'D', 'H', 'S'],
          especiales = ['A', 'J', 'Q', 'K'];

    let puntosJugadores = [];


    // ==================== REFERENCIAS DEL HTML ====================

    const btnPedir = document.querySelector('#btnPedir'),
          btnDetener = document.querySelector('#btnDetener'),
          btnNuevoJuego = document.querySelector('#btnNuevoJuego');

    const divCartasJugador = document.querySelectorAll('.divCartas'),
          puntosHTML = document.querySelectorAll('small');


    // ==================== BARAJA ====================

    const reiniciarJuego = (numJugadores = 2) => {

        console.clear();

        deck = [];
        deck = crearDeck();

        // 1. Vaciar los puntos antes de crearlos, si no se acumulan en cada partida
        puntosJugadores = [];
        for (let i = 0; i < numJugadores; i++) {
            puntosJugadores.push(0);
        }
        
        puntosHTML.forEach( elemento => elemento.innerText = 0);

        // 4. Quitar las cartas de la mesa (jugador y computadora)
        divCartasJugador.forEach( elemento => elemento.innerHTML = '' );

        // 5. Volver a habilitar los botones
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    };

    // Esta funcion crea una nueva baraja
    const crearDeck = () => {

        for (let i = 2; i <= 10; i++) {
            for (let tipo of tipos) {
                deck.push(i + tipo);
            }
        }

        for (let tipo of tipos) {
            for (let esp of especiales) {
                deck.push(esp + tipo);
            }
        }

        return _.shuffle(deck);
    };

    // Saca la ultima carta de la baraja
    const pedirCarta = () => {

        if (deck.length === 0) {
            throw 'No hay cartas en la Baraja';
        }

        return deck.pop();
    };

    // Devuelve cuantos puntos vale una carta
    const valorCarta = (carta) => {
        const valor = carta.substring(0, carta.length - 1);

        // ternario anidado: si no es numero, la A vale 11 y J, Q, K valen 10
        return isNaN(valor)
            ? (valor === 'A') ? 11 : 10
            : valor * 1;
    };


    // ==================== FUNCIONES DEL JUEGO ====================

    const desactivarAmbosBotones = () => {
        btnDetener.disabled = true;
        btnPedir.disabled = true;
    };

    // Se llama UNA sola vez, cuando la computadora termina su turno
    const determinarGanador = () => {

        // Saca los puntos del arreglo: [0] = jugador, [1] = computadora
        const [puntosJugador, puntosComputadora] = puntosJugadores;

        if (puntosJugador > 21) {
            alert('HAS PERDIDO, se paso de 21');
        } else if (puntosComputadora > 21) {
            alert('GANASTE, la computadora se paso de 21');
        } else if (puntosComputadora === puntosJugador) {
            alert('EMPATE, nadie gana');
        } else if (puntosJugador > puntosComputadora) {
            alert('GANASTE');
        } else {
            alert('COMPUTADORA GANA');
        }
    };

    // Turno: 0 = primero jugador y el ultimo sera la computadora.
    const acumularPuntos = ( carta, turno ) => {
            
        puntosJugadores[turno] = puntosJugadores[turno] + valorCarta(carta);
        puntosHTML[turno].innerText = puntosJugadores[turno];

        return puntosJugadores[turno];
            
    };

    // Crea la imagen de la carta y la agrega a la mesa de quien tenga el turno
    const crearCarta = (carta, turno) => {

        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        divCartasJugador[turno].append(imgCarta);
    };


    // Turno de la computadora: pide cartas hasta igualar o superar al jugador
    const turnoComputadora = (puntajeMinimo) => {

        let puntosComputadora = 0;

        do {
            const carta = pedirCarta();
            puntosComputadora = acumularPuntos(carta,puntosJugadores.length - 1)
            crearCarta(carta, puntosJugadores.length - 1);
            

            // Si el jugador ya se paso de 21, a la computadora le basta con una carta
            if (puntajeMinimo > 21) {
                break;
            }

        } while ((puntosComputadora < puntajeMinimo) && (puntajeMinimo <= 21));

        setTimeout(() => { determinarGanador(); }, 20);
    };


    // ==================== EVENTOS ====================

    btnPedir.addEventListener('click', () => {

        const carta = pedirCarta();
        const puntosJugador = acumularPuntos( carta, 0 );
        
        crearCarta(carta, 0);

        // Si el jugador llega a 21 o se pasa, termina su turno y juega la computadora
        if (puntosJugador >= 21) {
            desactivarAmbosBotones();
            turnoComputadora(puntosJugador);
        }
    });

    btnDetener.addEventListener('click', () => {
        desactivarAmbosBotones();
        turnoComputadora(puntosJugadores[0]);
    });

    // Boton para reiniciar todo el jeugo
    // Se usa una funcion flecha para que el evento del clic no llegue como numJugadores
    btnNuevoJuego.addEventListener('click', () => reiniciarJuego());


    // ==================== INICIO ====================

    reiniciarJuego();

return {
    nuevoJuego: reiniciarJuego
    };
})();
