import './render-add-button.css';
import { showModal } from '../render-modal/render-modal';



/**
 * 
 * @param {HTMLDivElement} element 
 */

export const renderAddButton = (element) => {

    const fadButton = document.createElement('button');
    fadButton.innerText = '+';
    fadButton.classList.add('fab-button)')

    element.append(fadButton);
    

    // Accion del boton Agregar Usuario
    fadButton.addEventListener('click', () => {
        showModal();
    });



};