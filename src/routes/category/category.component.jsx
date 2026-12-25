import {useContext, useState, useEffect, Fragment} from "react";
import {useParams} from "react-router-dom";

import ProductCard from "../../components/product-card/product-card.component.jsx";

import {CategoriesContext} from "../../contexts/categories.context.jsx";

import {CategoryContainer, Title} from './category.styles';

const Category = () => {
    const {category} = useParams();
    const {categoriesMap} = useContext(CategoriesContext);
    // to get products from category we could do
    // const products = categoriesMap[category] and if Category component rerenders It'll be gone but
    // this will happen every time this component rerenders that's why we use: useState, useEffect
    // because the only time we want to change these products if category value changes or categoriesMap changes
    const [products, setProducts] = useState(categoriesMap[category]);
                                    // starting value
    useEffect(() => {
        setProducts(categoriesMap[category]);

    }, [category, categoriesMap])

    return(
        <Fragment>
            <Title>{category.toUpperCase()}</Title>
            <CategoryContainer>
                {
                    // when app first mount categoriesMap is an {}
                    // CategoriesContext fetches data asynchronously
                    // when app first mount it tries to run this code synchronously before getting our
                    // categories from firestore so:
                    products && // if products undefined don't render and only render if it has a value
                    products.map((product) => <ProductCard key={product.id} product={product}/>)
                }
            </CategoryContainer>
        </Fragment>
    )
};

export default Category;