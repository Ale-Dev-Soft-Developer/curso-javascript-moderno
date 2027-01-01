
import { loadUserByPage } from "../use-cases/load-user-by-page";
const state = {
    currentPage:0,
    users:[]
};


const loadNextPage = async () => {
    await loadUserByPage(state.currentPage + 1)

};
    

const loadPreviousPage = async () => {throw new Error("No implementado");}


const onUserChanged = () => {throw new Error("No implementado");}


const reloadPage = async () => {throw new Error("No implementado");}









export default {
    loadNextPage,
    loadPreviousPage,
    onUserChanged,
    reloadPage,

    getUser: () => [...state.users],
    getCurrentPage: () => state.currentPage
};