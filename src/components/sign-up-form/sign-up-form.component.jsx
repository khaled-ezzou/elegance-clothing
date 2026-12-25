import { useState } from "react";

import { createAuthUserWithEmailAndPassword, createUserDocumentFromAuth } from "../../utils/firebase/firebase.utils.js";

import FormInput from "../form-input/form-input.component.jsx";
import Button from "../button/button.component.jsx";

const defaultFormFields = {
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
}

import {SignUpContainer} from './sign-up-form.styles';

const SignUpForm = () => {
    const [formFields, setFormFields] = useState(defaultFormFields);
    const {displayName, email, password, confirmPassword} = formFields;

    const resetFormFields = () => {
        setFormFields(defaultFormFields);
    };

    const handleSubmit = async (event) => {
        event.preventDefault(); //stops any default behavior from the form and we handle it ourselves

        if(password !== confirmPassword) {
          alert('Passwords don\'t match');
          return;
        }

        try {
            // user coming when we sign up and it's name if null
            const {user} = await createAuthUserWithEmailAndPassword(email, password);
            //setCurrentUser(user);
            // to update name from null to what got written in the form fields
            await createUserDocumentFromAuth(user, { displayName });
            resetFormFields();
        } catch (error) {
            if(error.code === 'auth/email-already-in-use') {
                alert('Can\'t create user, email already in use');
            } else {
                console.error('User creation encountered an error',error);
            }
        }
    }

    const handleChange = (event) => { // whenever input changes it's called
        const {name, value} = event.target;
                                           // updates only the field we type in
        setFormFields({...formFields, [name]: value})
    };

    return(
        <SignUpContainer>
            <h2>Don't have an account?</h2>
            <span>Sign up with your email and password</span>
            <form onSubmit={handleSubmit}>
                <FormInput label='Display Name' type="text" required onChange={handleChange}  name='displayName' value={displayName}/> {/*used name in each form input to let the handleChange know which event is firing of the defaultFields */}

                <FormInput label='Email' type="email" required onChange={handleChange} name='email' value={email}/>

                <FormInput label='Password' type="password" required onChange={handleChange} name='password' value={password}/>

                <FormInput label='Confirm Password' type="password" required onChange={handleChange} name='confirmPassword' value={confirmPassword}/>
                <Button buttonType='inverted' type="submit">Sign Up</Button>
            </form>
        </SignUpContainer>
    );
}

export default SignUpForm;