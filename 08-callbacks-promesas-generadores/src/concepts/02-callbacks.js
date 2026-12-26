import { heroes } from '../data/heroes';


/** @param {HTMLDivElement} element */



export const callbacksComponent = (element) => {
    
    const id = '5d86371f9f80b591f499df32';
    const id2 = '5d86371f2343e37870b91ef1';
    
    findHero(id, (error,heroe1) => {
        //Forma de decir que si no hay heroe, imprime esto
        // element.innerHTML = heroe?.name || 'No hay heroe';
        
        if (error) {
            element.innerHTML = error;
            return;
        };

    findHero(id2, (error, heroe2) => {

        if (error) {
            element.innerHTML = error;
            return;
        };
            element.innerHTML = heroe2.name;
        

        element.innerHTML = `Aqui estan los Heroes: [${heroe1.name}] // [${heroe2.name}]`;
        
        })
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