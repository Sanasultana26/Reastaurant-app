import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

const Header = () => {
  return (
   <div className="header">
    <div className="logo-container">
      <img src="https://ik.imagekit.io/qaugm8aoer/The%20Royal%20Bites%20Gold%20Emblem.png " className="logo" />

    </div>

    <div className="navbar">
      <ul className="nav">
        <li>Home</li>
        <li>Menu</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

    </div>
    
    <div className="location">
      <img id="location-icon" src="https://media.istockphoto.com/id/1218138189/vector/location-icon-vector-pin-sign-isolated-on-white-background-navigation-map-gps-direction.jpg?s=170667a&w=0&k=20&c=KMV-5s0Jrbcq6y41Pbvg9VbMrgwn8P2AJF8ViyvJKb0= " alt="Location Icon" />
    <ul>
      <li>Deliver to</li>
      <li>Hyderabad</li>
    </ul>
    </div>
    

    <div className="cartLogo">
      <img src="https://static.vecteezy.com/system/resources/previews/004/798/846/original/shopping-cart-logo-or-icon-design-vector.jpg" alt="Cart Icon" />
    </div>
    
   </div>
  )
}

const RestaurantCard = ({resDetail}) => {
  const {resName,rating,price,time,cuisine,image}=resDetail
  return (
    <div className="card">
      <img className="card-icon" src={image} alt="Card Icon" />

      <h3 className='resName'>{resName}</h3>
      <h3 className='resRating'>{rating}</h3>
      <h3 className='resPrice'>{price}</h3>
      <h3 className='resTime'>{time}</h3>
      <h3 className='resCuisine'>{cuisine}</h3>

    </div>
  )
}


  const RestaurantArray = [
    {
      id: 1232,
      resName: "Lucky Multicuisine Restaurant",
      rating: "⭐3.8 (83K+ ratings)",
      price: "₹ 500 for two",
      time: "30 mins",
      cuisine: "Biryani, Tandoor, South Indian Somajiguda",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/yeyiqeakfhjj6cmeocsc"
    },
    {
      id: 1233,
      resName: "Spice Villa",
      rating: "⭐4.2 (50K+ ratings)",
      price: "₹ 600 for two",
      time: "25 mins",
      cuisine: "North Indian, Chinese, Mughlai",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/bdykdarqxmdrmuwvkcne"
    },
    {
      id: 1234,
      resName: "Tandoori Express",
      rating: "⭐4.0 (70K+ ratings)",
      price: "₹ 450 for two",
      time: "20 mins",
      cuisine: "Tandoori, Indian, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/gwrll4onstnloq2bjdjj"
    },
    {
      id: 1235,
      resName: "Biryani House",
      rating: "⭐4.5 (90K+ ratings)",
      price: "₹ 700 for two",
      time: "35 mins",
      cuisine: "Biryani, Hyderabadi, Mughlai",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/f594f4f63d3e00e93203f02d40e38d24"
    },
    {
      id: 1236,
      resName: "Curry Corner",
      rating: "⭐3.9 (60K+ ratings)",
      price: "₹ 550 for two",
      time: "28 mins",
      cuisine: "Indian, Chinese, South Indian",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/4/24/e2e82c07-a50e-43d8-8205-60f6af8f0ddd_65ccdde7-ccc6-4558-b1a8-19a0ee2a99bf.jpeg"
    },
    {
      id: 1237,
      resName: "The Grill House",
      rating: "⭐4.3 (75K+ ratings)",
      price: "₹ 650 for two",
      time: "32 mins",
      cuisine: "Grill, Continental, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/mwdg1amjjze21mnpawgc"
    },
    {
      id: 1238,
      resName: "Veggie Delight",
      rating: "⭐4.1 (55K+ ratings)",
      price: "₹ 500 for two",
      time: "30 mins",
      cuisine: "Vegetarian, Indian, Chinese",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/7e745033d97075196483d956dc1c19da"
    },
    {
      id: 1239,
      resName: "Pizza Paradise",
      rating: "⭐4.4 (80K+ ratings)",
      price: "₹ 600 for two",
      time: "25 mins",
      cuisine: "Italian, Pizza, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/FOOD_CATALOG/IMAGES/CMS/2025/12/25/384ea12d-7f29-4fc6-8383-87732b4e2a57_c6046299-4056-42ce-9932-261069cf47e8.jpg"
    },
    {
      id: 1240,
      resName: "Sushi World",
      rating: "⭐4.6 (95K+ ratings)",
      price: "₹ 800 for two",
      time: "40 mins",
      cuisine: "Japanese, Sushi, Seafood",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/FOOD_CATALOG/IMAGES/CMS/2024/12/16/24f5e120-5a73-4c2b-9851-a356dda1b544_c139b594-bb8d-451c-9ef4-b0a73d5b05a9.jpg"
    },
    {
      id: 1241,
      resName: "Burger Hub",
      rating: "⭐3.7 (45K+ ratings)",
      price: "₹ 400 for two",
      time: "20 mins",
      cuisine: "Burgers, Fast Food, American",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2024/11/14/4fe24ecc-ac3a-4ed6-a3ec-b0e5fc09d016_624472.jpg"
    },
    {
      id: 1242,
      resName: "Pasta Palace",
      rating: "⭐4.2 (70K+ ratings)",
      price: "₹ 550 for two",
      time: "30 mins",
      cuisine: "Italian, Pasta, Continental",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/Autosuggest/Top%20200%20queries/Pasta.png"
    },
    {
      id: 1243,
      resName: "Seafood Shack",
      rating: "⭐4.5 (85K+ ratings)",
      price: "₹ 750 for two",
      time: "35 mins",
      cuisine: "Seafood, Indian, Chinese",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/FOOD_CATALOG/IMAGES/CMS/2025/3/7/19f127ec-ce8a-4e01-b71c-9e50bc18d555_7f0dabff-8c75-4367-a92a-1e59d6481163.JPG"
    },
    {
      id: 1244,
      resName: "Dessert Haven",
      rating: "⭐4.3 (60K+ ratings)",
      price: "₹ 500 for two",
      time: "25 mins",
      cuisine: "Desserts, Bakery, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/8/19/41fbf84d-769c-463f-83c1-17d1e597a75b_1426241.jpg"
    },
    {
      id: 1245,
      resName: "Bakery Delight",
      rating: "⭐4.1 (50K+ ratings)",
      price: "₹ 450 for two",
      time: "20 mins",
      cuisine: "Bakery, Desserts, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2024/8/1/05ce215f-e2ba-434c-b140-4eb05e3fa7ce_27665%20(1).jpg"
    },
    {
      id: 1246,
      resName: "Indian Spice",
      rating: "⭐4.4 (75K+ ratings)",
      price: "₹ 600 for two",
      time: "30 mins",
      cuisine: "Indian, North Indian, South Indian",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/Autosuggest/Top%20200%20queries/South%20Indian%20Thali.png"
    },
    {
      id: 1247,
      resName: "Chinese Wok",
      rating: "⭐4.2 (65K+ ratings)",
      price: "₹ 550 for two",
      time: "28 mins",
      cuisine: "Chinese, Asian, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/6/7/38c2e066-8dd1-453d-b7c9-a40b4706dd55_8f6bfe25-466b-4c8a-88a5-73c27e254c42.jpg_compressed"
    },
    {
      id: 1248,
      resName: "Mediterranean Grill",
      rating: "⭐4.5 (80K+ ratings)",
      price: "₹ 700 for two",
      time: "35 mins",
      cuisine: "Mediterranean, Grill, Healthy",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/9cd45dc41436e8a96594de8811cf6987"
    },
    {
      id: 1249,
      resName: "Vegan Bistro",
      rating: "⭐4.3 (55K+ ratings)",
      price: "₹ 500 for two",
      time: "30 mins",
      cuisine: "Vegan, Healthy, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/eom681jmemao411hlffz"
    },
    {
      id: 1250,
      resName: "Street Food Express",
      rating: "⭐4.0 (70K+ ratings)",
      price: "₹ 400 for two",
      time: "20 mins",
      cuisine: "Street Food, Indian, Fast Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2025/7/31/c14f42c6-99c9-4cb8-9c52-63e889935a63_1163695.jpg"
    },
    {
      id: 1251,
      resName: "Fine Dine Palace",
      rating: "⭐4.6 (90K+ ratings)",
      price: "₹ 800 for two",
      time: "40 mins",
      cuisine: "Fine Dining, Continental, Indian",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/b33020eb6608b35bc925b8cf8614b418"
    }

  ];

const Body = () => {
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
         {RestaurantArray.map((resobj)=>{
          return <RestaurantCard key={resobj.id} resDetail={resobj}/>
         })}
  
      
      
    </div>
    </div>
   
  )
}

const Footer = () => {
  return (
    <div className="footer">

    <h2>Royal Bites</h2>
    <p> Delicious food, unforgettable moments. <br />
      Enjoy the royal taste with every bite!</p>
    <div className="footer-links">
        <h3>Quick Links</h3>
        <ul>
          <li>Home</li>
          <li>Menu</li>
          <li>About Us</li>
          <li>Contact</li>
        </ul>
      </div>

      <div className="footer-contact">
        <h3>Contact Us</h3>
        <p>Hyderabad, India</p>
        <p>support@royalbites.com</p>
        <p>+91 XXXXX XXXXX</p>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Royal Bites. All Rights Reserved.</p>
      </div>

    </div>
  )
}


const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <Footer />
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<AppLayout />)
      
