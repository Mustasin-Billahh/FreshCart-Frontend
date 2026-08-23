import { useContext } from "react";
import { useNavigate } from "react-router";
import { CartContext } from "../../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice,
  } = useContext(CartContext);

  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-12">
        <div className="max-w-4xl mx-auto text-center bg-white rounded-xl p-10 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-2">
            Add some products to your cart first.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">

            {cart.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-contain bg-gray-50 rounded-lg"
                />

                {/* Product Information */}
                <div className="flex-1">

                  <h2 className="font-bold text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    ৳{item.price}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center gap-3 mt-3">

                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                      className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
                    >
                      +
                    </button>

                  </div>
                </div>

                {/* Price + Remove */}
                <div className="text-right">

                  <p className="font-bold text-gray-800">
                    ৳{item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-sm text-red-500 hover:text-red-700 mt-3"
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm h-fit">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between text-gray-600 mb-3">
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between text-gray-600 mb-3">
              <span>Delivery</span>
              <span>Free</span>
            </div>

            <div className="border-t pt-4 mt-4 flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>৳{totalPrice}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;