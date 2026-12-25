

const RestaurantCard = ({resDetail}) => {
  const {resName,rating,price,time,cuisine,image}=resDetail
  return (
    <div className="card">
      <img className="card-icon" src={image} alt="Card Icon" />

      <h3 className='resName'>{resName}</h3>
      <h3 className='resRating'>"⭐"{rating}</h3>
      <h3 className='resPrice'>{price}</h3>
      <h3 className='resTime'>{time}</h3>
      <h3 className='resCuisine'>{cuisine}</h3>

    </div>
  )
}


export default RestaurantCard;