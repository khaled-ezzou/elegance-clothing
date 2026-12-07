import { useState } from "react";

import FormInput from "../form-input/form-input.component.jsx";
import Button from "../button/button.component.jsx";

//import { UserContext } from "../../contexts/user.context.jsx";

import { signInWithGooglePopup, signInAuthUserWithEmailAndPassword } from "../../utils/firebase/firebase.utils.js";

import '../button/button.styles.scss';

import './sign-in-form.styles.scss';

const defaultFormFields = {
    email: '',
    password: '',
}

const SignInForm = () => {
    const [formFields, setFormFields] = useState(defaultFormFields);
    const { email, password} = formFields;

    //const { setCurrentUser } = useContext(UserContext);

    const resetFormFields = () => {
        setFormFields(defaultFormFields);
    };

    const signInWithGoogle = async () => {
        await signInWithGooglePopup();
        //setCurrentUser(user); // catch user to context when signing in

    }

    const handleSubmit = async (event) => {
        event.preventDefault();


        try {
            await signInAuthUserWithEmailAndPassword(email, password);

            //setCurrentUser(user); // to set current user when the user value comes back

            resetFormFields();
        } catch (error) {
            switch (error.code) {
                case 'auth/invalid-credential':
                    alert('Invalid email or password. Please try again.');
                    break;
                case 'auth/user-not-found':
                    alert('No user associated with this email.');
                    break;
                case 'auth/wrong-password':
                    alert('Incorrect password for email.');
                    break;
                case 'auth/invalid-email':
                    alert('The email address is badly formatted.');
                    break;
                case 'auth/user-disabled':
                    alert('This user account has been disabled by an administrator.');
                    break;
                case 'auth/too-many-requests':
                    alert('Access temporarily disabled due to many failed attempts. Try again later.');
                    break;
                case 'auth/network-request-failed':
                    alert('Network error. Please check your internet connection.');
                    break;
                default:
                    console.log(error);
            }
        }
    }

    const handleChange = (event) => {
        const {name, value} = event.target;

        setFormFields({...formFields, [name]: value})
    };

    return(
        <div className='sign-up-container'>
            <h2>Already have an account?</h2>
            <span>Sign in with your email and password</span>
            <form onSubmit={handleSubmit}>

                <FormInput label='Email' type="email" required onChange={handleChange} name='email' value={email}/>

                <FormInput label='Password' type="password" required onChange={handleChange} name='password' value={password}/>
                <div className='buttons-container'>
                    <Button type="submit">Sign In</Button>
                    <Button type='button' buttonType='google' onClick={signInWithGoogle}>Google sign in</Button>
                    {/*type button with google to prevent error message from alerting when using popup sign in method*/}
                </div>
            </form>
        </div>
    );
}

export default SignInForm;