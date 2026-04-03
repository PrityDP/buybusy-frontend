import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductAsync } from "../redux/reducers/productSlice";
import { selectAllProducts } from "../redux/reducers/productSlice";

import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import Loader from "./Loader";
import Error from "./Error";
import "./ProductList.css";

const ProductList = () => {
    const dispatch = useDispatch();

    // Get products 
    const products = useSelector(selectAllProducts);

    // Get other state from Redux
    const { page, filter, loading, error } = useSelector((state) => state.products);

    // Debug products what values coming for products
    console.log("Products from Redux:", products);


    //Fetch when page/filter changes
    useEffect(() => {
        dispatch(fetchProductAsync({ page, ...filter }));
    }, [dispatch, page, filter]);

    // UI states
    if (loading) return <Loader />;
    if (error) return <Error message={error} />;
    if (!products.length) {
        return <p>No products found</p>;
    }

    return (

        <div className="product-list">
            <div className="grid">
                {products.map((p) => (
                    <ProductCard key={p._id} product={p} />
                ))}
            </div>

            <Pagination />
        </div>
    );
};

export default ProductList;