import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerAsyncThunk, authSelector } from "../redux/reducers/authSlice";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../Components/Loader";
import Error from "../Components/Error";
import "./Auth.css";

const SignUp = () => {
    const [form, setForm] = useState({ name: "", email: "", password: "", });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector(authSelector);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await dispatch(registerAsyncThunk(form));

        if (res.meta.requestStatus === "fulfilled") {
            navigate("/login");
        }
    };

    return (
        <div className="auth">
            {loading && <Loader />}
            {error && <Error message={error} />}

            <form onSubmit={handleSubmit}>
                <h2>Sign Up</h2>

                <input
                    placeholder="Enter Name"
                    required
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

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

                <button type="submit">Register</button>

                <p>
                    Already have account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    );
};

export default SignUp;