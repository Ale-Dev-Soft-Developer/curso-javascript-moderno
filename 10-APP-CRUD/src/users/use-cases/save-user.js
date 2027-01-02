import { User } from "../models/users";


/**
 * 
 * @param {Like<User>} userLike 
 */
export const saveUser = async (userLike) => {
    const user = new User(userLike);
    
    //TODO: Aqui falta un mapper

    if (user.id) {
        throw ('No implementado');
    };

    const updateUser = await createUser(user);
    return updateUser;
};



/**
 * @param {User} user
 */
const createUser = async (user) => {
    const url = `${import.meta.env.VITE_BASE_URL}/users`;
    const resp = await fetch(url, {
        method: 'POST',
        body: JSON.stringify(user),
        headers: {
            'Content-Type': 'application/json'
        },
    });

    const newUser = await resp.json();
    console.log({newUser});
    return newUser;
};