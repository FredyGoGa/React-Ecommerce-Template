import React, { useEffect } from "react";
import "./App.css";

// Toast Notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

//component
import Header from "./components/Header/Header";
//router
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
//container
import Home from "./container/Home/Home";
import Login from "./container/Login/Login";
import Checkout from "./container/Checkout/Checkout";
import Orders from "./container/Orders/Orders";
import CheckoutSuccess from "./container/CheckoutSuccess/CheckoutSuccess";
import CheckoutError from "./container/CheckoutError/CheckoutError";
import CheckoutPending from "./container/CheckoutPending/CheckoutPending";
import AdminDashboard from "./container/AdminDashboard/AdminDashboard";
import Footer from "./container/Footer/Footer";
import { useStateValue } from "./StateProvider/StateProvider";
import UploadImage from "./container/UploadImage/UploadImage";
import { AdminRoute } from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  const [{ user }, dispatch] = useStateValue();

  useEffect(() => {
    // Recuperar usuario del localStorage si existe (Mock)
    const authUserJson = localStorage.getItem("authUser");
    if (authUserJson) {
      try {
        const authUser = JSON.parse(authUserJson);
        dispatch({ type: "SET_USER", user: authUser });
        console.log("✅ Usuario recuperado del localStorage:", authUser);
      } catch (error) {
        console.error("Error al recuperar usuario:", error);
      }
    } else {
      console.log("ℹ️  Sin usuario logueado");
    }
  }, [dispatch]);

  console.log("Usuario actual:", user);
  return (
    <div className="app">
      <Router>
        <Header></Header>
        <Switch>
          <Route path="/" component={Home} exact></Route>
          <Route path="/uploadImage" component={UploadImage}></Route>
          <Route path="/login" component={Login}></Route>
          <Route path="/checkout" component={Checkout}></Route>
          <Route path="/checkout-success" component={CheckoutSuccess}></Route>
          <Route path="/checkout-error" component={CheckoutError}></Route>
          <Route path="/checkout-pending" component={CheckoutPending}></Route>
          <Route path="/orders" component={Orders}></Route>
          <AdminRoute path="/admin" component={AdminDashboard}></AdminRoute>
        </Switch>
        <Footer></Footer>
        {/* Toast Container para notificaciones */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </Router>
    </div>
  );
}

export default App;
