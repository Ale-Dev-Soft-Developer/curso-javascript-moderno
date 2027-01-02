import './render-add-button.css';



/**
 * 
 * @param {HTMLDivElement} element 
 */

export const renderAddButton = (element, callback) => {

    const fadButton = document.createElement('button');
    fadButton.innerText = '+';
    fadButton.classList.add('fab-button)')

    element.append(fadButton);
    

    // Accion del boton Agregar Usuario
    fadButton.addEventListener('click', () => {
        throw Error('Funcion no implementada');
    });



};