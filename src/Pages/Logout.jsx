import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logoutAsyncThunk } from "../redux/reducers/authSlice";
import { useNavigate } from "react-router-dom";

const Logout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(logoutAsyncThunk());
        navigate("/login");
    }, []);

    return <p>Logging out...</p>;
};

export default Logout;