import { heroes } from '../data/heroes'


/** @param {HTMLDivElement} element */   

export const promiseComponent = (element) => {
    
    // const id1 = '5d86371f9f80b591f499df32';
    const renderHero = (hero) => {
        element.innerHTML =  `<h3> ${hero.name} </h3>`
    };

    const renderTwoHeroes = ( hero1, hero2 ) => {

        element.innerHTML = `
        <h3> ${hero1.name} </h3>
        <h3> ${hero2.name} </h3>
        `};


    const renderError = (error) => {
        element.innerHTML = `
        <h1> ERROR </h1>
        <h3> ${error} </h3>
        `
    };
    
    const id1 = '5d86371f9f80b591f499df32';
    const id2 = '5d86371fd55e2e2a30fe1cc4'
    
    
    //! Forma con el metodo all()
    //! Este se puede utilizar cuando cada promesa es independiente.
    Promise.all([
        findHero(id1),
        findHero(id2)
    ]).then(([hero1, hero2]) => renderTwoHeroes(hero1,hero2)).catch(renderError)
   
   
    //!Forma refactorizada
    //REFACTORIZACION DEL PROMISE HELL
    // let hero1;
    // findHero(id1)
    //     .then( hero => {
    //         hero1 = hero;
    //         return findHero(id2);
    //     }).then( hero2 => {
    //         renderTwoHeroes(hero1,hero2)
    //     }).catch(renderError)
    
    //!Forma 2  CON UN PROMISE HELL
    //CODIGO CON UN PROMISE HELL
    // findHero( id1 )
    //     .then( (hero1) => {

    //         findHero(id2)
    //             .then( hero2 => {
    //                 renderTwoHeroes(hero1,hero2)
    //             })
    //             .catch(renderError);
    //     })
    //     .catch( renderError)
    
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