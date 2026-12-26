
/** @param {HTMLDivElement} element */
import { heroes } from "../data/heroes";

   

export const asyncAwaitComponent = async (element) => {
    
    try {
        const id1 = '5d86371f2343e37870b91ef1';
        const id2 = '5d86371f97c29d020f1e1f6d';

        const {name:hero1} = await findHero( id1 );
        const {name:hero2} = await findHero(id2);

        element.innerHTML = `${hero1} // ${hero2}`;

    } catch ( error ) {
         element.innerHTML = error
    };
    
    
};

const findHero = async(id) => {
    
    const hero = heroes.find(hero => hero.id === id)

    if ( !hero )
        throw `El Heroe con el id: [${id}] no se ha encontardo `;

    return hero;

};