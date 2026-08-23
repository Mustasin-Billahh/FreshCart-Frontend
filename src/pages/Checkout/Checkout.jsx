import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { CartContext } from "../../context/CartContext";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      return;
    }

    setLoading(true);

    try {
      // Order API will be connected here later

      const orderData = {
  customer: formData,

  items: cart.map((item) => ({
    productId: item._id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    image: item.image,
  })),

  totalPrice,
};

const response = await fetch("http://localhost:6500/api/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(orderData),
});

const data = await response.json();

if (!response.ok) {
  throw new Error(data.message || "Failed to place order");
}

alert("Order placed successfully!");

clearCart();
navigate("/orders");
    } catch (error) {
      console.error("Error placing order:", error);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some products before checking out.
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
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Customer Information */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Delivery Information
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Enter your delivery address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 disabled:bg-gray-400"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-sm p-6 h-fit">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">

              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4"
                >
                  <div className="flex items-center gap-3">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-contain bg-gray-50 rounded-lg"
                    />

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        ৳{item.price} × {item.quantity}
                      </p>
                    </div>

                  </div>

                  <p className="font-bold text-gray-800">
                    ৳{item.price * item.quantity}
                  </p>
                </div>
              ))}

            </div>

            <div className="border-t border-gray-200 mt-6 pt-6">

              <div className="flex justify-between text-gray-600 mb-3">
                <span>Subtotal</span>
                <span>৳{totalPrice}</span>
              </div>

              <div className="flex justify-between text-gray-600 mb-3">
                <span>Delivery</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>৳{totalPrice}</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;