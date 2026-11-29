import App from "./components/App";
import CartPage from "./components/Cart/CartPage";
import ErrorPage from "./components/Error/ErrorPage";
import HomePage from "./components/Home/HomePage";
import ShopPage from "./components/Shop/ShopPage";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "shop",
        element: <ShopPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
    ],
  },
];

export default routes;
