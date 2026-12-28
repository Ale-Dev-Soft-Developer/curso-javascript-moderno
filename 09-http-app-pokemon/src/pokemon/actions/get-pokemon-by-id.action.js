
// aplicando memoria caché
const pokemonCache = new Map();

/**
 * 
 * FETCH Pokemon information from PokeAPI
 * @param {number} id 
 * @returns { Promise<Object> } Pokemon Information
 */
export const getPokemonById = async (id) => {

    //Si el id estaba en memoria cache entonces lo imprime de ahi y no vuelve a hacer la consulta.
    if (pokemonCache.has(id)) {
        console.log('Servido de caché');
        return pokemonCache.get(id)
    };
    
    // Lo mismo de abajo pero mucho mas ordenado
    try{
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();
        
        const pokemonData = {
            id: data.id,
            name: data.name,
            image: data.sprites.front_default
        };
        
        console.log({pokemonData});

        
        // Devolver los datos para que lleguen al .then() de quien llamo a la funcion
        pokemonCache.set(id, pokemonData); 
        return pokemonData;

    } catch ( error ){
        console.warn(error);
    };
    
    



   
    // DE ESTA FORMA NO HAY QUE HACERLO
    // fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    // .then(response => {
    //     // console.log({response});
    //     // throw new Error("Pokemon no Existe");
    //     return response.json();
    // })
    // .then(data => {
    //     console.log({data});  
    // })
    // .catch(error => {
    //     console.warn(error);
    // })

}