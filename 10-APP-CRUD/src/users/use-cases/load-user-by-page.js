import { localHostUserToModel } from "../mappers/localhost-user.mapper";
import { User } from "../models/users";
/**
 * 
 * @param {Number} page 
 * @returns { Promise<User[]> }
 */


// se deja el page=1 para que por defecto parta de la pagina 1.
export const loadUserByPage = async (page = 1) => {
    
    const url = `${import.meta.env.VITE_BASE_URL}/users?_page=${page}`;
    const res = await fetch(url);
    const {data:dataUser} = await res.json()
    
    const users =  dataUser.map(localHostUserToModel);

    return users;

};