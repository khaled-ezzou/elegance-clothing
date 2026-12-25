import {Link} from "react-router-dom";

import ProductCard from "../product-card/product-card.component.jsx";

import './category-preview.styles.scss'

const CategoryPreview = ({title, products}) => {
    return(
        <div className='category-preview-container'>
            <div>
                <h2>
                    {/*we added a span to be able to click on span only not entire h2 width*/}
                    <Link className='title' to={title}>{title.toUpperCase()}</Link>
                </h2>
                <div className='preview'>
                    {
                        products
                            .filter((_, idx)=>idx<4)
                            .map((product) =>
                            <ProductCard key={product.id} product={product}/>)
                    }
                </div>
            </div>
        </div>
    )
}

export default CategoryPreview;