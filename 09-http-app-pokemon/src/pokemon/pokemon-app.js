import { getPokemonById } from "./actions/get-pokemon-by-id.action";


/**
 * Esta funcion crea la aplicacion en el div enviado
 * @param {HTMLDivElement} element 
 */

export const PokemonApp = (element) => {

    document.title = 'Pokemon App'; 
    const titleElement = document.querySelector('#app-title')
    
    //! Formas de cambiar el titulo
    // 1. Se puede hacer de esta manera
    titleElement.innerHTML = 'Poke Poke Pokemon';

    // 2. Se puede hacer de esta otra manera
    if (titleElement) titleElement.innerHTML = 'Pokemoooon';

    // 3. Se puede hacer de esta otra manera
    // si existe titleElemt entonces haz esto:
    titleElement && (titleElement.innerHTML = 'Pokemon App');
    


    console.log(' Hola Mundo ');
    console.log(element);
  
    getPokemonById(1)

};