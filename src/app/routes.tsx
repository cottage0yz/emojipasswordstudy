import { createBrowserRouter } from "react-router";
import Welcome from "./pages/Welcome";
import CreatePassword from "./pages/CreatePassword";
import Login from "./pages/Login";
import Result from "./pages/Result";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Welcome,
  },
  {
    path: "/create-password",
    Component: CreatePassword,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/result",
    Component: Result,
  },
]);
