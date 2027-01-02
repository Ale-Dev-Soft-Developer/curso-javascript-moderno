import modalHtml from "./render-modal.html?raw";
import './render-modal.css';

let modal, form;

// TODO: Cargar usuario por ID
export const showModal = (idUsuario) => {
    modal?.classList.remove('hide-modal');

    if (modal && idUsuario) {};
};

export const hideModal = ( ) => {
    modal?.classList.add('hide-modal');
    
    //! Si existe el formulario, lo reseteo para que no quede con los datos del usuario anterior
    form?.reset();
};



/**
 * 
 * @param {HTMLDivElement} element 
 * @param {(userLike) => Promise<void>} callback 
 */
export const renderModal = (element, callback) => {
    
    if (modal) return;

    modal = document.createElement('div');
    modal.innerHTML = modalHtml;
    modal.className = 'modal-container hide-modal';
    form = modal.querySelector('form');



    modal.addEventListener('click', (event) => {
        if (event.target.className === 'modal-container') {
            hideModal();
        };
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        
        const formData = new FormData( form );
        const userLike = {};

        for (const [key,value]  of formData) {
            if (key === 'balance') {
                userLike[key] = +value;
                continue;
            };

            if (key === 'isActive') {
                userLike[key] = (value === 'on') ? true : false;
                continue;
            };

            userLike[key] = value;

        };
        console.log(userLike);
        // TODO: guardar usuario
        await callback( userLike );

        hideModal();

    });

    element.append(modal);
};