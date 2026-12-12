import { createContext, useState, useEffect } from 'react';

import {createUserDocumentFromAuth, onAuthChangedListener} from '../utils/firebase/firebase.utils.js';
//Context has 2 pieces
// -1-the actual storage itself and it's the literal context and it's value we want to access
export const UserContext = createContext({
    currentUser: null,
    setCurrentUser : () => null,
});
// -2- The provider which is the actual component and it returns <UserContext.Provider>
export const UserProvider = ({ children }) => {
    // store current user
    const [currentUser, setCurrentUser] = useState(null); // store value
    // generate the value that is passed to provider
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
    //                           holds the actual contextual values , children is app
    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
    // .provider is the component that we wrap around any other component that needs access to values inside it
}