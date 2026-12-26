import { heroes } from '../data/heroes'


/** @param {HTMLDivElement} element */   

export const promiseComponent = (element) => {
    
    // const id1 = '5d86371f9f80b591f499df32';
    const renderHero = (hero) => {
        element.innerHTML =  `<h3> ${hero.name} </h3>`
    };


    const renderError = (error) => {
        element.innerHTML = `
        <h1> ERROR </h1>
        <h3> ${error} </h3>
        `
    };
    
    const id1 = '5d86371f9f80b591f499df32';
    
    findHero(id1)
        .then( renderHero )
        .catch(renderError)
    
};

/**
 * 
 * @param {String} id 
 * @param {Promise<String>}
 */

const findHero = (id) => {
    return new Promise(( resolve,reject )=>{
    console.log('Hola Mundo');
            
        const hero = heroes.find(hero => hero.id === id);
        
        if (hero){
            resolve(hero);
            return;
        }

        reject(`El Heroe con el id: [${id}] no se encontró`);

    });
    
    // Forma tradicional de instanciar y acceder a los atributos
    //const hero = heroes.find(hero => hero.id);
};