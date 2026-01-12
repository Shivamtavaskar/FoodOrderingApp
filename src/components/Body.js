 
import RestaurantCard from "./RestaurantCard";
import restaurantList from "../utils/mockData";

const Body = () => {
    return (
      <div className="body">
        <div className="search">
          <input type="text" placeholder="Search here..." />
          <button>Search</button>
        </div>
        <div className="res-container">
            {restaurantList.map(restaurant=>(
                <RestaurantCard key={restaurant.id} resObj={restaurant} />
            ))}
        </div>
      </div>
    );
}

export default Body;