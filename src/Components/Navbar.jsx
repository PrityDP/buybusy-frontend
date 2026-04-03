import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setFilter } from "../redux/reducers/productSlice";
import { uploadProfilePicAsyncThunk, logoutAsyncThunk, authSelector } from "../redux/reducers/authSlice";
import "./Navbar.css";

const Navbar = () => {
    const { user } = useSelector(authSelector);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const fileInputRef = useRef();

    const handleLogout = async () => {
        await dispatch(logoutAsyncThunk());
        navigate("/login");
    };

    //HANDLE IMAGE UPLOAD
    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("profilePic", file);

        await dispatch(uploadProfilePicAsyncThunk(formData));
    };

    return (
        <div className="navbar">

            {/* LEFT */}
            <div className="nav-left">
                <Link to="/" className="logo">BuyBusy</Link>
                <Link to="/" className="nav-link">Home</Link>
            </div>

            {/* CENTER */}
            <input
                className="search"
                placeholder="Search products..."
                onChange={(e) =>
                    dispatch(setFilter({ search: e.target.value }))
                }
            />

            {/* RIGHT */}
            <div className="nav-right">
                {user ? (
                    <>
                        {/* Cart */}
                        <Link to="/cart" className="nav-link">
                            Cart 🛒
                        </Link>

                        {/* PROFILE */}
                        <div className="profile">

                            {/*CLICKABLE IMAGE */}
                            <img
                                src={`http://localhost:4000${user.profilePic}`}
                                alt="user"
                                className="avatar"
                                onClick={() => fileInputRef.current.click()}
                            />

                            <span>{user.name}</span>

                            {/*HIDDEN INPUT */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: "none" }}
                                onChange={handleImageChange}
                            />
                        </div>

                        {/* LOGOUT */}
                        <button className="logout-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="nav-link">Login</Link>
                )}
            </div>
        </div>
    );
};
export default Navbar;