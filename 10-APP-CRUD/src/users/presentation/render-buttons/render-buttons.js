import usersStore from "../../store/users-store";
import { renderTable } from "../render-table/render-table";
import './render-buttons.css'

/**
 * 
 * @param {HTMLDivElement} element 
 */



export const renderButtons = (element) => {

    // Creandpo el Boton que diga ´Next´
    const nextButton = document.createElement('button');
    nextButton.innerText = 'Next ->';

    // Creando el Boton que diga ´Previous´
    const prevButton = document.createElement('button');
    prevButton.innerText = ' <- Previous';

    const currentPageLabel = document.createElement('span');
    currentPageLabel.id = 'current-page';
    currentPageLabel.innerText = usersStore.getCurrentPage();

    element.append( prevButton, currentPageLabel, nextButton );


    // Accion del boton NEXT
    nextButton.addEventListener('click', async() => {
        await usersStore.loadNextPage();
        currentPageLabel.innerText = usersStore.getCurrentPage();
        renderTable(element);
    });


    // Accion del boton NEXT
    prevButton.addEventListener('click', async() => {
        await usersStore.loadPreviousPage();
        currentPageLabel.innerText = usersStore.getCurrentPage()
        renderTable(element);
    });
    

};