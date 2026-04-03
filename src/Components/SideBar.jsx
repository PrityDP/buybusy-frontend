import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/reducers/productSlice";
import "./SideBar.css";

const SideBar = () => {
    const dispatch = useDispatch();
    // get price from Redux store
    const price = useSelector((state) => state.products.filter.maxPrice);
    return (
        <>
            <div className='sidebar'>
                <h3>Filters:</h3>

                <button onClick={() => dispatch(setFilter({ category: "", search: "", maxPrice: "" }))}>
                    All
                </button>

                <button onClick={() => dispatch(setFilter({ category: "Electronics" }))}>
                    Electronics
                </button>

                <button onClick={() => dispatch(setFilter({ category: "Fashion" }))}>
                    Fashion
                </button>

                <button onClick={() => dispatch(setFilter({ category: "Accessories" }))}>
                    Accessories
                </button>
                {/* Reset */}
                <button onClick={() => dispatch(setFilter({ category: "", maxPrice: "", search: "" }))}>
                    Reset Filters
                </button>

                {/* Range slider */}
                <input type='range' min="0" max="80000" value={price || 0}
                    onChange={(e) => dispatch(setFilter({ maxPrice: e.target.value }))} />
                {/* Display value */}
                <p>Max Price: ₹{price || 0}</p>
            </div>
        </>
    );
};

export default SideBar;