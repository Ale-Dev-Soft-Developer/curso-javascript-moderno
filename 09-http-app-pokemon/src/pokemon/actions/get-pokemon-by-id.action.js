
/**
 * 
 * FETCH Pokemon information from PokeAPI
 * @param {number} id 
 * @returns { Object } Pokemon Information
 */
export const getPokemonById = (id) => {
    
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(response => {
        // console.log({response});
        // throw new Error("Pokemon no Existe");
        return response.json();
    })
    .then(data => {
        console.log({data});  
    })
    .catch(error => {
        console.warn(error);
    })
    
    return{}
}