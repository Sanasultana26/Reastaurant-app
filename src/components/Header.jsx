import { Link } from "react-router-dom";
import {locationIcon,cartIcon,logo} from "../utils/constants"


const Header = () => {
  
  return (
   <div className="header">
    <div className="logo-container">
      <img src={logo} className="logo" />

    </div>

    <div className="navbar">
      <ul className="nav">
        <li><Link to={"/home"}>Home</Link></li>
        <li><Link to={"/menu"}>Menu</Link></li>
        <li><Link to={"/about"}>About</Link></li>
        <li><Link to={"/contact"}>Contact</Link> </li>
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