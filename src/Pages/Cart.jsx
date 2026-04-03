import React, { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { getCartAsync, removeFromCartAsync, updateCartAsync, cartSelector } from "../redux/reducers/cartSlice";

import "./Cart.css";

const Cart = () => {
    const dispatch = useDispatch();

    // Get cart items from Redux
    const { items } = useSelector(cartSelector);
    // Calculate total price
    const totalPrice = useMemo(() => {
        return items.reduce(
            (acc, item) => acc + item.product.price * item.qty,
            0
        );
    }, [items]);

    // Calculate items quantity 
    const totalItems = useMemo(() => {
        return items.reduce((acc, item) => acc + item.qty, 0)
    }, [items]);

    // Remove item
    const handleRemove = async (id) => {
        const confirmDelete = window.confirm("Remove this item from cart?");
        if (!confirmDelete) return;

        const res = await dispatch(removeFromCartAsync(id));

        if (res.meta.requestStatus === "fulfilled") {
            toast.success("Item removed from cart");
        } else {
            toast.error("Failed to remove item");
        }
    };

    // Update quantity
    const handleQtyChange = (productId, qty) => {
        if (qty < 1) return;
        dispatch(updateCartAsync({ productId, qty }));
    };

    // Empty cart UI
    if (!items.length) {
        return (
            <div className="empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add some products to see them here.</p>
            </div>
        );
    }

    return (
        <div className="cart-container">
            {/* LEFT SIDE */}
            <div className="cart-items">
                <h2>Your Cart 🛒</h2>

                {items.map((item) => (
                    <div key={item._id} className="cart-card">
                        {/* IMAGE */}
                        <img
                            src={`http://localhost:4000${item.product.image}`}
                            alt={item.product.title}
                        />

                        {/* DETAILS */}
                        <div className="cart-details">
                            <h4>{item.product.title}</h4>

                            <p className="price">₹{item.product.price}</p>

                            {/* QUANTITY */}
                            <div className="qty-container">
                                <button
                                    onClick={() =>
                                        handleQtyChange(item.product._id, item.qty - 1)
                                    }
                                >
                                    -
                                </button>

                                <span>{item.qty}</span>

                                <button
                                    onClick={() =>
                                        handleQtyChange(item.product._id, item.qty + 1)
                                    }
                                >
                                    +
                                </button>
                            </div>

                            {/* REMOVE */}
                            <button
                                className="remove-btn"
                                onClick={() => handleRemove(item.product._id)}
                            >
                                ❌ Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* RIGHT SIDE - SUMMARY */}
            <div className="cart-summary">
                <h3>Order Summary</h3>

                <p>Total Items: {totalItems}</p>

                <h2>Total: ₹{totalPrice}</h2>

                <button className="checkout-btn">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;