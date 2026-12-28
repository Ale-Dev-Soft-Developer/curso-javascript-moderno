
/**
 * 
 * FETCH Pokemon information from PokeAPI
 * @param {number} id 
 * @returns { Promise<Object> } Pokemon Information
 */
export const getPokemonById = async (id) => {
    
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
    
    return{}
}