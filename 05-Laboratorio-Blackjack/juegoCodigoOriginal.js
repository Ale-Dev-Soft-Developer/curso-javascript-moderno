    /**
     * VALORES DE LAS CARTAS
     * 2C = TWO OF CLUBS (TREBOLES)
     * 2D = TWO OF DIAMONDS (DIAMANTES)
     * 2H = TWO OF HEARTS (CORAZONES)
     * 2S = TWO OF SPADES (ESPADAS)
     */

    (() => {
    // ==================== VARIABLES ====================

    let deck = [];
    const tipos = ['C', 'D', 'H', 'S'];
    const especiales = ['A', 'J', 'Q', 'K'];

    // Variables para almacenar puntos
    let puntosJugador = 0;
    let puntosComputadora = 0;


    // ==================== REFERENCIAS DEL HTML ====================

    const btnPedir = document.querySelector('#btnPedir');
    const btnDetener = document.querySelector('#btnDetener');
    const btnNuevoJuego = document.querySelector('#btnNuevoJuego')

    const puntosHTML = document.querySelectorAll('small');
    const divCartasJugador = document.querySelector('#jugador-cartas');
    const divCartasComputadora = document.querySelector('#computadora-cartas');


    // ==================== BARAJA ====================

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

        // arreglo barajeado con la libreria UNDERSCORE, metodo _.shuffle
        deck = _.shuffle(deck);
        // console.log(deck);
        return deck;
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

    // Crea la imagen de la carta y la agrega a la mesa (jugador o computadora)
    const mostrarCarta = (carta, contenedor) => {
        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        contenedor.append(imgCarta);
    };

    const desactivarAmbosBotones = () => {
        btnDetener.disabled = true;
        btnPedir.disabled = true;
    };

    // Se llama UNA sola vez, cuando la computadora termina su turno
    const determinarGanador = () => {

        if (puntosJugador > 21) {
            alert('EL JUGADOR HA PERDIDO, se paso de 21');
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

    const reiniciarJuego = () => {
        
        console.clear();
        
        deck = []
        deck = crearDeck();

        // 2. Puntos en las variables
        puntosJugador = 0;
        puntosComputadora = 0;

        // 3. Puntos en pantalla
        puntosHTML[0].innerText = 0;
        puntosHTML[1].innerText = 0;

        // 4. Quitar las cartas de la mesa
        divCartasJugador.innerHTML = '';
        divCartasComputadora.innerHTML = '';

        // 5. Volver a habilitar los botones
        btnPedir.disabled = false;
        btnDetener.disabled = false;

    };


    // Turno de la computadora: pide cartas hasta igualar o superar al jugador
    const turnoComputadora = (puntajeMinimo) => {

        do {
            const carta = pedirCarta();
            puntosComputadora = puntosComputadora + valorCarta(carta);
            puntosHTML[1].innerText = puntosComputadora;
            mostrarCarta(carta, divCartasComputadora);

            // Si el jugador ya se paso de 21, a la computadora le basta con una carta
            if (puntajeMinimo > 21) {
                break;
            }

        } while ((puntosComputadora < puntajeMinimo) && (puntajeMinimo <= 21));

        
        setTimeout(() => {determinarGanador();}, 20);

        
    };


    // ==================== EVENTOS ====================

    btnPedir.addEventListener('click', () => {

        const carta = pedirCarta();
        puntosJugador = puntosJugador + valorCarta(carta);
        puntosHTML[0].innerText = puntosJugador;
        mostrarCarta(carta, divCartasJugador);

        // Si el jugador llega a 21 o se pasa, termina su turno y juega la computadora
        if (puntosJugador >= 21) {
            desactivarAmbosBotones();
            turnoComputadora(puntosJugador);
        }
    });

    btnDetener.addEventListener('click', () => {
        desactivarAmbosBotones();
        turnoComputadora(puntosJugador);
    });

    // Boton para reiniciar todo el jeugo
    btnNuevoJuego.addEventListener('click', reiniciarJuego)


    // ==================== INICIO ====================
    reiniciarJuego()

    })();