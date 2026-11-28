import CartPage from "./components/Cart/CartPage";
import ErrorPage from "./components/Error/ErrorPage";
import HomePage from "./components/Home/HomePage";
import ShopPage from "./components/Shop/ShopPage";

const routes = [
  {
    path: "/",
    element: <HomePage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "shop",
    element: <ShopPage />,
  },
  {
    path: "cart",
    element: <CartPage />,
  },
];

export default routes;
