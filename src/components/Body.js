import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { RES_URL } from "../utils/constants";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [searchText, setsearchText] = useState("");
  const [filteredRestaurants, setFilteredRestaurants] =
    useState(listOfRestaurants);
  const[loading,setLoading] =useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        RES_URL
      );
      const json = await res.json();
      setListOfRestaurants(json);
      setFilteredRestaurants(json);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  function filterList() {
    const filteredList = listOfRestaurants.filter(
      (restaurant) => restaurant.rating > 4.1
    );
    setListOfRestaurants(filteredList);
  }

  const handleSearch = () => {
    const filteredRestaurants = listOfRestaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredRestaurants(filteredRestaurants);
  };

  //conditional rendering
  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="search">
        <input
          type="text"
          placeholder="Search here..."
          value={searchText}
          onChange={(e) => setsearchText(e.target.value)}
        />
        {console.log(searchText)}
        <button onClick={handleSearch}>Search</button>
      </div>

      <div>
        <button className="filter-btn" onClick={filterList}>
          Filter restaurants
        </button>
      </div>

      <div className="res-container">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} resObj={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
