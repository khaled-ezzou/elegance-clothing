import { createContext, useState, useEffect } from 'react';

import {createUserDocumentFromAuth, onAuthChangedListener} from '../utils/firebase/firebase.utils.js';

export const UserContext = createContext({
    currentUser: null,
    setCurrentUser : () => null,
});

export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const value = { currentUser, setCurrentUser };
    useEffect(()=>{
        const unsubscribe = onAuthChangedListener( (user) => {
            console.log(user);
            if (user) {
                createUserDocumentFromAuth(user);
            }
            setCurrentUser(user);
        })
        return unsubscribe
    },[])
    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
    // .provider is the component that we wrap around any other component that needs access to values inside it
}