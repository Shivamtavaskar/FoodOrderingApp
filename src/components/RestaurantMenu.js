import { useParams } from "react-router-dom";
import useRestaurantData from "../utils/useRestaurantData";
import { useDispatch } from "react-redux";
import { addItem, decreaseItem, increaseItem} from "../utils/CartSlice";

const RestaurantMenu = () => {
  const { id } = useParams();
  const resInfo = useRestaurantData(id);

  const dispatch = useDispatch();

  if (!resInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold text-gray-600">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Restaurant Info */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <img
          src={resInfo.image}
          alt={resInfo.name}
          className="w-full h-64 object-cover"
        />

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {resInfo.name}
          </h1>

          <div className="flex items-center gap-4 mb-3">
            <span className="text-green-600 font-semibold">
              ⭐ {resInfo.rating}
            </span>
          </div>

          <p className="text-gray-600">
            <span className="font-semibold text-gray-700">Cuisines:</span>{" "}
            {resInfo.cuisines.join(", ")}
          </p>
        </div>
      </div>

      {/* Menu Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Menu</h2>

        <ul className="space-y-4">
          {resInfo.dishes.map((dish) => (
            <li
              key={dish.id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-800 font-medium">{dish.name}</span>
              <span className="text-gray-700 font-semibold">₹{dish.price}</span>
              <button onClick={() => dispatch(decreaseItem({ id: dish.id }))}>
                -
              </button>

              <button
                onClick={() =>
                  dispatch(
                    addItem({
                      id: dish.id,
                      name: dish.name,
                      price: dish.price,
                    }),
                  )
                }
              >
                Add
              </button>

              <button onClick={() => dispatch(increaseItem({ id: dish.id }))}>
                +
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RestaurantMenu;
