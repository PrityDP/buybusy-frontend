import { Link } from "react-router-dom";
import "./PageNotFound.css";

const PageNotFound = () => {
    return (
        <div className="notfound">
            <h1>404</h1>
            <p>Page Not Found</p>
            <Link to="/">Go Home</Link>
        </div>
    );
};

export default PageNotFound;