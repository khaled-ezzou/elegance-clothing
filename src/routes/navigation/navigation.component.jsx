import { Fragment, useContext } from 'react';
import { Outlet, Link } from "react-router-dom";

import CartIcon from "../../components/cart-icon/cart-icon.component.jsx";
import CartDropdown from "../../components/cart-dropdown/cart-dropdown.component.jsx";

import { UserContext } from "../../contexts/user.context.jsx";
import {CartContext} from "../../contexts/cart.context.jsx";

import CrownLogo from '../../assets/crown.svg?react'; {/*check router video 7*/}
import { signOutUser } from "../../utils/firebase/firebase.utils.js";

import './navigation.styles.scss';

// import {ReactComponent as CrownLogo} from '../../assets/crown.svg'

const Navigation = () => {
    const { currentUser } = useContext(UserContext);
    const {isCartOpen} = useContext(CartContext)

    return (
        <Fragment> {/*renders to nothing when it's mounted on the DOM instead of using div which covers the whole page in our case and here we used it because we don't need a parent div that wraps our components*/}
            <div className='navigation'>
                <Link className='logo-container' to='/'>
                    <CrownLogo className='logo'/>
                </Link>
                <div className='nav-links-container'>
                    <Link className='nav-link' to='/shop'>SHOP</Link>
                    {
                        currentUser ? (
                            <span className='nav-link' onClick={signOutUser}>SIGN OUT</span>
                        ) : (
                            <Link className='nav-link' to='/auth'>SIGN IN</Link>
                        )
                    }
                    <CartIcon/>
                </div>
                {isCartOpen && <CartDropdown/>}
            </div>
            <Outlet /> {/*renders everything under the Navigation component*/}
        </Fragment>
    );
}

export default Navigation;