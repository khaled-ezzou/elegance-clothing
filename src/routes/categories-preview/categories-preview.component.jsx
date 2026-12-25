import {useContext, Fragment} from "react";

import {CategoriesContext} from "../../contexts/categories.context.jsx";

import CategoryPreview from "../../components/category-preview/category-preview.component.jsx";

const CategoriesPreview = () => {
    // we need categoriesMap because we need to generate a set of different preview for each of the different categories so the CategoryPreview need to receive products from categoriesMap
    const { categoriesMap } = useContext(CategoriesContext);
    return(
        <Fragment>
            {Object.keys(categoriesMap).map((title) => {
                const products = categoriesMap[title];
                return (
                    <CategoryPreview key={title} title={title} products={products} />
                );
            })}
        </Fragment>
    );
};

export default CategoriesPreview;

