import { renderButtons } from "./presentation/render-buttons/render-buttons";
import { renderTable } from "./presentation/render-table/render-table";
import { renderAddButton } from "./presentation/render-add-button/render-add-button";
import { renderModal } from "./presentation/render-modal/render-modal";
import usersStore from "./store/users-store";


/**
 * 
 * @param {HTMLDivElement} element 
 */




export const UserApp = async(element) => {
    element.innerHTML = 'Loading...'
    await usersStore.loadNextPage();

    element.innerHTML = ''

    renderTable(element);
    renderButtons(element);
    renderAddButton(element);
    renderModal(element);
    
};