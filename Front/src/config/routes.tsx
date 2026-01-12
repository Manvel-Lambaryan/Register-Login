import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />, // '/' կբացի Login
  },
  {
    path: "/login",
    element: <Login />, // '/login' նույնպես կբացի Login
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
