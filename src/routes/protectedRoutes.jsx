import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { authSelector } from "../redux/reducers/authSlice";
import Loader from "../Components/Loader";

const ProtectedRoutes = ({ children }) => {
    const { isAuthenticated, loading } = useSelector(authSelector);

    // Wait until auth check completes
    if (loading) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};
export default ProtectedRoutes;