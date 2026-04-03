import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setFilter } from "../redux/reducers/productSlice";
import useDebounce from '../hooks/useDebounce';
import "./SearchBar.css";



const SearchBar = () => {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const debounced = useDebounce(text, 500);

    //(always dispatch, even empty string)
    useEffect(() => {
        dispatch(setFilter({ search: debounced }));
    }, [debounced, dispatch]);

    return (
        <>
            <input className='search' placeholder='Search products here...'
                onChange={(e) => setText(e.target.value)} />
        </>
    )
}

export default SearchBar;