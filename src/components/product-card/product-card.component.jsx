import { useContext } from "react";

import Button, {BUTTON_TYPE_CLASSES} from "../button/button.component.jsx";
import { CartContext } from "../../contexts/cart.context.jsx";

import {ProductCartContainer, Name, Price, Footer} from './product-card.styles';


const ProductCard = ({product}) => {
    const {name, price, imageUrl} = product;
    const { addItemToCart } = useContext(CartContext)

    const addProductToCart = () => addItemToCart(product) // this is the function that takes the product that is essentially in the productsContext to pass it to the dropdown

    return (
        <ProductCartContainer>
            <img src={imageUrl} alt={`${name}`}/>
            <Footer>
                <Name>{name}</Name>
                <Price>{price}</Price>
            </Footer>
            <Button buttonType={BUTTON_TYPE_CLASSES.inverted} onClick={addProductToCart}>Add to card</Button>
        </ProductCartContainer>
    );
}

export default ProductCard;