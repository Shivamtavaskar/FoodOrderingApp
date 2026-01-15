import { useParams } from "react-router-dom";
import useRestaurantData from "../utils/useRestaurantData";

const RestaurantMenu = () => {
  const { id } = useParams();
  
  const resInfo = useRestaurantData(id);
  console.log(resInfo)

  if (!resInfo) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="res-menu">
      <h1>{resInfo.name}</h1>
      <h3>{resInfo.rating} ⭐</h3>
      <p>
        <b>Cuisines:</b> {resInfo.cuisines.join(", ")}
      </p>

      <h2>Menu</h2>
      <ul>
        {resInfo.dishes.map((dish) => (
          <li key={dish.id}>
            {dish.name} – ₹{dish.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantMenu;
