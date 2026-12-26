
/** @param {HTMLDivElement} element */
import { heroes } from "../data/heroes";

   

export const asyncComponent = (element) => {
    
    const id1 = '5d86371fd55e2e2a30fe1ccb';

    findHero(id1)
        .then(name => element.innerHTML = name )
        .catch(error => element.innerHTML = error)
};


/**
 * 
 * @param {String} id 
 */

const findHero = async (id) => {

    const hero = heroes.find(hero =>  hero.id === id );

    if (!hero) {
        throw `El Heroe con el id :[${id}] no se ha encontrado`
    }
    return hero.name;
}