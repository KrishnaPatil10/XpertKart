import { createBrowserRouter, type RouteObject } from "react-router-dom";
import MainLayout from "@/layout/MainLayout/MainLayout";
import Home from "@/pages/Home/Home";
import { Cart } from "@/pages/Cart";

export const AppRoutes: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "cart", element: <Cart /> },
    ],
  },
];

export const router = createBrowserRouter(AppRoutes);
