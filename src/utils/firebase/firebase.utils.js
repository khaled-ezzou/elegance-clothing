import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import {  getFirestore, doc, getDoc, setDoc, collection, writeBatch, query, getDocs } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyCf77JUcb1DtF4DkRNshbLosGnCLNfhr_Y",
    authDomain: "elegance-clothing-db.firebaseapp.com",
    projectId: "elegance-clothing-db",
    storageBucket: "elegance-clothing-db.firebasestorage.app",
    messagingSenderId: "939167040790",
    appId: "1:939167040790:web:d4aeaac1a5dad463fe7c37"
};

const fireBaseApp = initializeApp(firebaseConfig); // fireBaseApp is the SDK itself

const googleProvider = new GoogleAuthProvider(); // Initialize a provider in order to use google Authentication service

googleProvider.setCustomParameters({
    prompt: "select_account" // forces user to select an account
});

export const auth = getAuth(); // export our authentication using an instance we created because we need one authentication for different providers
// auth used for configuration with firebase
export const signInWithGooglePopup = () => signInWithPopup(auth, googleProvider); // here auth manages overall user session while googleProvider holds the specific settings required to authenticate with google;

export const db = getFirestore();

export const addCollectionAndDocuments = async (collectionKey, objectsToAdd) => {
    const collectionRef = collection(db, collectionKey);
    // create a batch to add our objects to line 29 in one successful transaction
    const batch = writeBatch(db);
    // batch instance allow us to attach set, add ...etc
    objectsToAdd.forEach((object) => {
        const docRef = doc(collectionRef, object.title.toLowerCase());
        batch.set(docRef, object);
    });
    await batch.commit();
    console.log('done')
};

export const getCategoriesAndDocuments = async () => {
    // builds a collection reference pointing to 'categories' collection using initialized db instance
    const collectionRef = collection(db, 'categories');
    // wraps the reference in a firestore query object. targeting all documents in the collection
    const q = query(collectionRef);

    const querySnapshot = await getDocs(q);
    // querySnapshot.docs gives an array
    const categoryMap = querySnapshot.docs.reduce((acc, docSnapshot) => {
        const {title, items} = docSnapshot.data();
        acc[title.toLowerCase()] = items;
        return acc
    }, {});
    
    return categoryMap;
}

export const createUserDocumentFromAuth = async (userAuth, additionalInformation) => {
    const userDocRef = doc(db, 'users', userAuth.uid);
    // userDocRef is a special object that Firestore uses when talking about actual instance of a document model
    // userAuth.uid come from sign in with pop up - UserCredentialImp => user => uid (unique ID identifier)
    // to check if the doc exists db we pass db and userAuth is the response from firebase we get and uid is the unique identifier we get in the response user object when we sign in

    console.log(userDocRef); // we get reference object in the database that we get and set data to

    const userSnapshot = await getDoc(userDocRef); // snapshot is the way to check if the reference we get exists in our database (it's like a screen snapshot)
    console.log(userSnapshot);
    console.log(userSnapshot.exists()); // checks if user exists in our database

    if(!userSnapshot.exists()) {
        const { displayName, email } = userAuth; // if it doesn't exist
        const createdAt = new Date();

        try {
            await setDoc(userDocRef, {
                displayName, // overrides null values
                email,
                createdAt,
                ...additionalInformation
            });
        } catch (error) {
            console.log('error creating user', error.message);
        }
    }
    return userDocRef;
}

export const createAuthUserWithEmailAndPassword = async (email, password) => {
    if(!email || !password) return;
    return await createUserWithEmailAndPassword(auth, email, password)
}

export const signInAuthUserWithEmailAndPassword = async (email, password) => {
    if(!email || !password) return;
    return await signInWithEmailAndPassword(auth, email, password)
}

export const signOutUser = async () => await signOut(auth);

export const onAuthChangedListener = (callback) => onAuthStateChanged(auth,callback);