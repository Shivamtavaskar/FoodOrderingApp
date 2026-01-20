import { useSelector, useDispatch } from "react-redux";
import { increaseItem, decreaseItem, removeItem } from "../utils/CartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const { items, subtotal, tax, deliveryCost, totalAmount } = useSelector(
    (state) => state.cart,
  );

  if (items.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600">Your cart is empty 🛒</div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {/* CART ITEMS */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-white p-4 rounded-lg shadow"
          >
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-600">
                ₹{item.price} × {item.quantity}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(decreaseItem({ id: item.id }))}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                −
              </button>

              <span className="font-semibold">{item.quantity}</span>

              <button
                onClick={() => dispatch(increaseItem({ id: item.id }))}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                +
              </button>

              <button
                onClick={() => dispatch(removeItem({ id: item.id }))}
                className="ml-3 text-red-500 font-semibold"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* BILL SUMMARY */}
      <div className="mt-6 bg-gray-100 p-4 rounded-lg">
        <h3 className="text-xl font-semibold mb-3">Bill Details</h3>

        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>Tax (5%)</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>Delivery Charges</span>
          <span>₹{deliveryCost.toFixed(2)}</span>
        </div>

        <hr className="my-2" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total Amount</span>
          <span>₹{totalAmount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Cart;
