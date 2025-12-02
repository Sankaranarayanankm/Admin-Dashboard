import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./pages/ErrorPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import UserPage from "./pages/UserPage.jsx";
import SalesPage from "./pages/SalesPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";

const router = createBrowserRouter([
  {
    element: <App />,
    path: "/",
    errorElement: <ErrorPage />,
    children: [
      {
        element: <OverviewPage />,
        path: "/",
      },
      {
        element: <ProductPage />,
        path: "/products",
      },
      {
        element: <UserPage />,
        path: "/users",
      },
      {
        element: <SalesPage />,
        path: "/sales",
      },
      {
        element: <OrdersPage />,
        path: "/orders",
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
