import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import AppLayout from './AppLayout'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./components/About.jsx"
import Error from "./components/Error.jsx";
import Contact from './components/Contact.jsx';
import Body from './components/Body.jsx';
import RestaurantCard from './components/RestaurantCard.jsx';
import RestaurantMenu from './components/RestaurantMenu.jsx';



const appRouter=createBrowserRouter([
    {
        path:"/",
        element:<AppLayout/>,
        children:[
            {
            path:"/",
            element:<Body/>

        },
        {
        path:"/about",
        element:<About/>
    },
    {
        path:"/contact",
        element:<Contact/>
    },
{
    path:"/menu/:resId",
    element:<RestaurantMenu/>
}],
     errorElement:<Error/>
       
    }
   
])


const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<RouterProvider router={appRouter}/>)
      
