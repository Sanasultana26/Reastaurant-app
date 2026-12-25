import {locationIcon,cartIcon,logo} from "../utils/constants"


const Header = () => {
  return (
   <div className="header">
    <div className="logo-container">
      <img src={logo} className="logo" />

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
      <img id="location-icon" src={locationIcon} alt="Location Icon" />
    <ul>
      <li>Deliver to</li>
      <li>Hyderabad</li>
    </ul>
    </div>
    

    <div className="cartLogo">
      <img src={cartIcon} alt="Cart Icon" />
    </div>
    
   </div>
  )
}


export default Header;