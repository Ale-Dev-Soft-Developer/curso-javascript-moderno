import { heroes } from '../data/heroes';


/** @param {HTMLDivElement} element */



export const callbacksComponent = (element) => {
    
    const id = '5d86371f9f80b591f499df32'
    
    findHero(id, (error,heroe) => {
        //Forma de decir que si no hay heroe, imprime esto
        // element.innerHTML = heroe?.name || 'No hay heroe';
        
        if (error) {
            element.innerHTML = error;
            return;
        };

        element.innerHTML = heroe?.name || 'No hay heroe';
    });
    
    
};


/**
 * 
 * @param {string} id 
 * @param {Function} callback 
 */ //con este error: string|null le digo que puede ser un string o null el error.
/** @param {(error: string|null, hero: object) => void } callback */

const findHero = (id,callback) => {

    const hero = heroes.find( hero => hero.id === id );

    if ( !hero ) {
        callback(`El heroe con id: {${id} } No se ha encontrado`);
        return; //Regresa un undefined
    }
    

    callback(null, hero)
};