import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const RestaurantMenu=()=>{
    const {resId}=useParams();

    const [menu,setmenu]=useState(null)


    useEffect(()=>{
     callMenuApi()
    },[])


    async function callMenuApi() {
   const response=await fetch("https://proxy.corsfix.com/?https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.38430&lng=78.45830&restaurantId="+resId)
   const data=await response.json()
   setmenu(data.data.cards)
    }


     if(menu==null){       
    return <div>Loading....</div>
     }else{
        return <div>Restaurant Menu Page: {menu[2].card.card.info.name}</div>;
     }
}
export default RestaurantMenu;