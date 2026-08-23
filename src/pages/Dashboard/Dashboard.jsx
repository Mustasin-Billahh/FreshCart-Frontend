import { Link } from "react-router";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Manage your FreshCart application.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Products */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800">
              Products
            </h2>

            <p className="text-gray-500 mt-2 mb-5">
              Add, edit and remove products from the store.
            </p>

            <Link
              to="/admin/products"
              className="inline-block bg-green-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Manage Products
            </Link>
          </div>

          {/* Orders */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800">
              Orders
            </h2>

            <p className="text-gray-500 mt-2 mb-5">
              View customer orders.
            </p>

            <Link
              to="/orders"
              className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              View Orders
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;