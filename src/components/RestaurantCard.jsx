import { swiggyBaseUrl } from "../utils/constants";


const RestaurantCard = ({resDetail}) => {
  const {name,avgRating,costForTwo,sla,cuisines,cloudinaryImageId}=resDetail
  
  return (
    <div className="card">
      <img className="card-icon" src= {swiggyBaseUrl+cloudinaryImageId} alt="Card Icon" />

      <h3 className='resName'>{name}</h3>
      <h3 className='resRating'>"⭐"{avgRating}</h3>
      <h3 className='resPrice'>{costForTwo}</h3>
      <h3 className='resTime'>{sla.deliveryTime}</h3>
      <h3 className='resCuisine'>{cuisines}</h3>

    </div>
  )
}


export default RestaurantCard;