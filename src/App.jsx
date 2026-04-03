import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCartAsync } from "./redux/reducers/cartSlice";


import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Cart from "./Pages/Cart";
import Logout from "./Pages/Logout";
import PageNotFound from "./Pages/PageNotFound";
import ProtectedRoutes from "./routes/protectedRoutes";

const Layout = () => {
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);

  // If user is Authenticated then only this useEffect will run and dispatch getCartAsync Thunk
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getCartAsync());
    }
  }, [dispatch, isAuthenticated]);

  return (
    <>
      {/*ALWAYS SHOW NAVBAR */}
      <Navbar />

      <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route
            path="/cart"
            element={
              <ProtectedRoutes>
                <Cart />
              </ProtectedRoutes>
            }
          />

          <Route path="/logout" element={<Logout />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>

        {/* SHOW FOOTER */}
        <Footer />
      </main>
    </>
  );
}

const App = () => {

  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};

export default App;