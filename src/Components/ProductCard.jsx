import { useDispatch } from "react-redux";
import { addToCartAsync } from "../redux/reducers/cartSlice";
import { useCallback } from "react";
import toast from "react-hot-toast";
import "./ProductCard.css";


const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAdd = useCallback(async () => {
        const res = await dispatch(addToCartAsync({ productId: product._id, qty: 1 }));

        if (res.meta.requestStatus === "fulfilled") {
            toast.success("Product added to cart.");
        } else {
            toast.error("Failed to add a product.");
        }

    }, [dispatch, product._id]);

    return (
        <>
            <div className="card">
                <img src={`http://localhost:4000${product.image}`} />
                <h4>{product.title}</h4>
                <p>₹{product.price}</p>

                <button className="button" onClick={handleAdd}>Add to Cart</button>
            </div>
        </>
    )
}

export default ProductCard;