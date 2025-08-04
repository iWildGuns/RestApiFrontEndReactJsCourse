import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import Products from "./views/Products";
import NewProduct from "./views/NewProduct";
import EditProduct from "./views/EditProducts";
import { action as newProductAction } from "./actions/newProductAction";
import { action as editProductAction } from "./actions/editProductAction";
import { action as deleteProductAction } from "./actions/deleteProductAction";
import { action as updateAvailability } from "./actions/updateAvailability";
import { loader as productsLoader } from "./loaders/productsLoader";
import { loader as editProductLoader } from "./loaders/editProductLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Products />,
        loader: productsLoader,
        action: updateAvailability,
      },
      {
        path: "/products/add",
        element: <NewProduct />,
        action: newProductAction,
      },
      {
        path: "products/:id/edit", // ROA Pattern - Resource-oriented design
        element: <EditProduct />,
        action: editProductAction,
        loader: editProductLoader,
      },
      {
        path: "products/:id/eliminar",
        action: deleteProductAction,
      },
    ],
  },
]);
