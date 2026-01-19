import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { RES_URL } from "../utils/constants";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [searchText, setsearchText] = useState("");
  const [filteredRestaurants, setFilteredRestaurants] =
    useState(listOfRestaurants);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(RES_URL);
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
      (restaurant) => restaurant.rating > 4.1,
    );
    setListOfRestaurants(filteredList);
  }

  const handleSearch = () => {
    const filteredRestaurants = listOfRestaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredRestaurants(filteredRestaurants);
  };

  // conditional rendering
  if (loading) return <Shimmer />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Search & Filter Section */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
        {/* Search */}
        <div className="flex w-full md:w-auto">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => setsearchText(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>

        {/* Filter Button */}
        <button
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          onClick={filterList}
        >
          Filter Top Rated
        </button>
      </div>

      {/* Restaurant Cards */}
      <div className="flex h-1/2 w-1/2 ">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} resObj={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
