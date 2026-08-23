import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home"
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Shop from "../pages/shop/Shop";
import ProductDetails from "../pages/Product/ProductDetails";
import Checkout from "../pages/Checkout/Checkout";
import Cart from "../pages/cart/Cart";
import OrderHistory from "../pages/Orders/OrderHistory";
import Products from "../pages/Dashboard/Products";
import Dashboard from "../pages/Dashboard/Dashboard";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "auth/login",
        element: <Login />
    },
    {
        path: "auth/register",
        element: <Register />
    },
    {
        path: "Shop",
        element: <Shop />
    },
    {
        path: "product/:id",
        element: <ProductDetails />,
    },
    {
    path: "checkout",
    element: <Checkout />,
    },
    {
    path: "cart",
    element: <Cart />,
    },
    {
    path: "/admin/orders",
    element: <OrderHistory />,
    },
    {
  path: "/admin/products",
  element: <Products />,
}, {
  path: "/admin",
  element: <Dashboard />,
}
])

export default router;