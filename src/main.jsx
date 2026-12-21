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

const RestaurantCard = () => {
  return (
    <div className="card">
      <img className="card-icon" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/yeyiqeakfhjj6cmeocsc" alt="Card Icon" />

      <h3 className='resName'>Lucky Multicuisine Restaurant</h3>
      <h3 className='resRating'>⭐3.8 (83K+ ratings)</h3>
      <h3 className='resPrice'>₹ 500 for two</h3>
      <h3 className='resTime'>30 mins</h3>
      <h3 className='resCuisine'>Biryani, Tandoor, South Indian Somajiguda</h3>

    </div>
  )
}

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
      <div className="banner">
        <img src="https://img.pikbest.com/templates/20240602/restaurant-food-burger-web-banner-design_10587357.jpg!bw700" alt="Banner" />
      </div>
       <div className="restaurant-list">
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
      <RestaurantCard />
       <RestaurantCard />
      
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
      
