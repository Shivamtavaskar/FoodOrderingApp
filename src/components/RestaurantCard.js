import { Link } from "react-router-dom";

const RestaurantCard = ({ resObj }) => {
  const { id, name, image, rating } = resObj;

  return (
    <Link to={`/restaurant/${id}`} className="block">
      <div className="bg-white rounded-xl shadow-md m-auto p-auto">
        {/* Image */}
        <img src={image} alt={name} className="w-full h-48 object-cover" />

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 truncate">
            {name}
          </h3>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm font-medium text-green-600">
              ⭐ {rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
