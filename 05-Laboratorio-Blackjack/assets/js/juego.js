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
    
    console.log(deck);    
    // arreglo barajeado con la libreria UNDERSCORE, metodo _.shuffle
    deck = _.shuffle(deck)
    console.log(deck);
    return deck
    
}

crearDeck()