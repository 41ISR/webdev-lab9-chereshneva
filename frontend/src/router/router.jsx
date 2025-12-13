import { createBrowserRouter } from "react-router-dom"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Layout from "../pages/Layout"
import NavBar from "../components/NavBar"
import Logout from "../pages/Logout"


export const router = createBrowserRouter( 
    [
        {
            path: "/login",
            element: <Login />
        },
        {
            path: "/logout",
            element: <Logout />
        },
        {
            path: "/register",
            element: <Register />
        },
        {
            path: "/",
            element: <Layout />,
        }
    ]
)