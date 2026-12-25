import { useContext } from "react";

import Button, {BUTTON_TYPE_CLASSES} from "../button/button.component.jsx";
import { CartContext } from "../../contexts/cart.context.jsx";

import './product-card.styles.scss';


const ProductCard = ({product}) => {
    const {name, price, imageUrl} = product;
    const { addItemToCart } = useContext(CartContext)

    const addProductToCart = () => addItemToCart(product) // this is the function that takes the product that is essentially in the productsContext to pass it to the dropdown

    return (
        <div className='product-card-container'>
            <img src={imageUrl} alt={`${name}`}/>
            <div className='footer'>
                <span className='name'>{name}</span>
                <span className='price'>{price}</span>
            </div>
            <Button buttonType={BUTTON_TYPE_CLASSES.inverted} onClick={addProductToCart}>Add to card</Button>
        </div>
    );
}

export default ProductCard;