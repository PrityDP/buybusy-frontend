import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginAsyncThunk, authSelector } from "../redux/reducers/authSlice";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../Components/Loader";
import Error from "../Components/Error";
import "./Auth.css";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector(authSelector);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await dispatch(loginAsyncThunk(form));

        if (res.meta.requestStatus === "fulfilled") {
            navigate("/");
        }
    };

    return (
        <div className="auth">
            {loading && <Loader />}
            {error && <Error message={error} />}

            <form onSubmit={handleSubmit}>
                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    required
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    required
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <button type="submit">Login</button>

                <p>
                    New User? <Link to="/signup">Register Here</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;