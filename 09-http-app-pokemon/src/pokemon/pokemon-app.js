import { getPokemonById } from "./actions/get-pokemon-by-id.action";


/**
 * Esta funcion crea la aplicacion en el div enviado
 * @param {HTMLDivElement} element 
 */

export const PokemonApp = async (element) => {

    let pokemonId = 1;

    document.title = 'Pokemon App'; 
    const titleElement = document.querySelector('#app-title')
    
    //! Formas de cambiar el titulo
    // 1. Se puede hacer de esta manera
    // titleElement.innerHTML = 'Poke Poke Pokemon';

    // 2. Se puede hacer de esta otra manera
    // if (titleElement) titleElement.innerHTML = 'Pokemoooon';

    // 3. Se puede hacer de esta otra manera
    // si existe titleElemt entonces haz esto:
    titleElement && (titleElement.innerHTML = 'Pokemon App');

    //! Crear elementos HTML
    const loadingParagraph = document.createElement('P');
    const pokemonImage = document.createElement('img');
    const nextBtn = document.createElement('button');
    const prevBtn = document.createElement('button');

    //! Configuraciones
    loadingParagraph.textContent = 'Cargando...';
    nextBtn.textContent = 'Siguiente -->';
    prevBtn.textContent = '<--- Anterior';
    
    
    element.appendChild( loadingParagraph )
    element.appendChild( pokemonImage )
    element.appendChild( nextBtn )
    element.appendChild( prevBtn )

    
    
    //! Listeners de los botones
    nextBtn.addEventListener('click', async () => {
        loadingParagraph.textContent = `Cargando el siguiente Pokemon`;
        pokemonId++; // esto es igual a decir pokemonId = pokemonId + 1;
        renderPokemon( await getPokemonById(pokemonId) );    


    });

    prevBtn.addEventListener('click', async () => {
        
        if (pokemonId === 1) {
            return
        };
        
        loadingParagraph.textContent = 'Cargando el anterio Pokemón';
        pokemonId = pokemonId - 1; // Podria ser (pokemonId--; )
        renderPokemon( await getPokemonById(pokemonId) );

       

    });
   



    //! Renderizar el Pokemon
    const renderPokemon = (pokemon) => {
        pokemonImage.src = pokemon.image;
        loadingParagraph.textContent = `Pokemon #${pokemon.id} ${pokemon.name}`
    }


    
    //! Hacer la peticion inicial
    
    renderPokemon( await getPokemonById(pokemonId) );
};