
import { User } from "../models/users";
import { loadUserByPage } from "../use-cases/load-user-by-page";

const state = {
    currentPage:0,
    users:[]
};


const loadNextPage = async () => {
    
    const users = await loadUserByPage(state.currentPage + 1);
    
    if (state.currentPage >= 5) return;
    if (users.length === 0) return;

    state.currentPage += 1;
    state.users = users;


};
    

const loadPreviousPage = async () => {
   
    if (state.currentPage === 1) return ;
    const users = await loadUserByPage(state.currentPage - 1);
    state.users = users;
    state.currentPage -= 1;
};


const onUserChanged = () => {throw new Error("No implementado");}


const reloadPage = async () => {throw new Error("No implementado");}









export default {
    loadNextPage,
    loadPreviousPage,
    onUserChanged,
    reloadPage,


    /**
     * 
     * @returns {User[]}
     */
    getUsers: () => [...state.users],


     /**
     * 
     * @returns {Number}
     */
    getCurrentPage: () => state.currentPage
};