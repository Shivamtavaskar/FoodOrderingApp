import { Link } from "react-router-dom";

const RestaurantCard = ({ resObj }) => {
  const { id, name, image, rating } = resObj;

  return (
    <Link to={`/restaurant/${id}`} className="card-link">
      <div className="res-card">
        <img alt={name} />
        <h3>{name}</h3>
        <h4>{rating} ⭐</h4>
      </div>
    </Link>
  );
};

export default RestaurantCard;
