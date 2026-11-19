import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Home from "../Pages/Home";
import Protected from "../Layout/Protected";
import Cart from "../Pages/Cart";
import Profile from "../Pages/Profile";
import UnProtected from "../Layout/UnProtected";
import Auth from "../Pages/Auth";
import Product from "../Pages/Product";
import ProductDetails from "../Pages/ProductDetails";
import About from "../Pages/About";
import NotFound from "../Pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        element: <Protected />,
        children: [
          {
            path: "/cart",
            element: <Cart />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
        ],
      },
      {
        element: <UnProtected />,
        children: [
          {
            path: "/auth",
            element: <Auth />,
          },
        ],
      },
      {
        path: "/products/:categoryId/:categoryName",
        element: <Product />,
      },
      {
        path: "/product-details/:id/:name",
        element: <ProductDetails />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);


export default router;