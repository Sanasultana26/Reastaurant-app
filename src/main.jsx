import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import AppLayout from './AppLayout'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./components/About.jsx"
import Error from "./components/Error.jsx";

const appRouter=createBrowserRouter([
    {
        path:"/",
        element:<AppLayout/>,
        errorElement:<Error/>
    },
    {
        path:"/about",
        element:<About/>
    }
])


const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<RouterProvider router={appRouter}/>)
      
