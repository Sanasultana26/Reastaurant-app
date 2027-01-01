
import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import { Shimmer } from "./shimmer";
import { Link } from "react-router-dom";

const Body = () => {
  const [RestaurantArray, setRestaurantArray] = useState(null);

  async function fetchRestaurantArr() {
    let response = await fetch(
      "https://proxy.corsfix.com/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    let data = await response.json();

    setRestaurantArray(
      data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  }

  useEffect(() => {
    fetchRestaurantArr();
  }, []);

  if (RestaurantArray === null) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for your favourite food..."
        />
        <button>Search</button>
      </div>

      <div className="restaurant-list">
        {RestaurantArray.map((resobj) => {
          return (
            <Link key={resobj.info.id} to={`/menu/${resobj.info.id}`}>  <RestaurantCard 
             
              resDetail={resobj.info}
            /></Link>
         
          );
        })}
      </div>
    </div>
  );
};

export default Body;
