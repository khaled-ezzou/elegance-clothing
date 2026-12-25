import { Fragment, useContext } from 'react';
import { Outlet, Link } from "react-router-dom";

import CartIcon from "../../components/cart-icon/cart-icon.component.jsx";
import CartDropdown from "../../components/cart-dropdown/cart-dropdown.component.jsx";

import { UserContext } from "../../contexts/user.context.jsx";
import {CartContext} from "../../contexts/cart.context.jsx";

import CrownLogo from '../../assets/crown.svg?react'; {/*check router video 7*/}
import { signOutUser } from "../../utils/firebase/firebase.utils.js";

import {NavigationContainer, NavLinks, NavLink, LogoContainer} from './navigation.styles.jsx';

// import {ReactComponent as CrownLogo} from '../../assets/crown.svg'

const Navigation = () => {
    const { currentUser } = useContext(UserContext);
    const {isCartOpen} = useContext(CartContext)

    return (
        <Fragment> {/*renders to nothing when it's mounted on the DOM instead of using div which covers the whole page in our case and here we used it because we don't need a parent div that wraps our components*/}
            <NavigationContainer>
                <LogoContainer to='/'>
                    <CrownLogo className='logo'/>
                </LogoContainer>
                <NavLinks>
                    <NavLink to='/shop'>SHOP</NavLink>
                    {
                        currentUser ? (
                            <NavLink as='span' onClick={signOutUser}>SIGN OUT</NavLink>
                        ) : (
                            <NavLink to='/auth'>SIGN IN</NavLink>
                        )
                    }
                    <CartIcon/>
                </NavLinks>
                {isCartOpen && <CartDropdown/>}
            </NavigationContainer>
            <Outlet /> {/*renders everything under the Navigation component*/}
        </Fragment>
    );
}

export default Navigation;