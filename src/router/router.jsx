import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import Items from "../pages/Items/Items";
import About_Us from "../pages/About_Us/About_Us";
import DetailsItems from "../pages/Items/DetailsItems";





export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/items",
        Component: Items,
      },
      {
        path: "/items/:id",
        Component: DetailsItems,
      },
      {
        path: "/about-us",
        Component: About_Us,
      },
    ],
  },
]);
