const RestaurantCard = (props) => {
  const { name, cuisines, rating, deliveryTime, costForTwo, image } =
    props.resObj;
  return (
    <div className="res-card">
      <img src={image} alt="res-logo" />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{rating} ⭐</h4>
      <h4>{deliveryTime} ⏰</h4>
      <h4>{costForTwo} 💰</h4>
    </div>
  );
};

export default RestaurantCard;