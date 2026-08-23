import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    discountPrice: "",
    image: "",
    category: "Fruit & Vegetables",
    stock: "",
    rating: "",
    unit: "piece",
    vendorName: "FreshCart Seller",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.data || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      discountPrice: "",
      image: "",
      category: "Fruit & Vegetables",
      stock: "",
      rating: "",
      unit: "piece",
      vendorName: "FreshCart Seller",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `http://localhost:6500/api/products/${editingId}`
        : "http://localhost:6500/api/products";

      const method = editingId ? "PUT" : "POST";

      const productData = {
        ...formData,
        price: Number(formData.price),
        discountPrice: formData.discountPrice
          ? Number(formData.discountPrice)
          : null,
        stock: Number(formData.stock),
        rating: formData.rating ? Number(formData.rating) : 0,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      alert(
        editingId
          ? "Product updated successfully!"
          : "Product added successfully!"
      );

      resetForm();
      fetchProducts();
    } catch (error) {
      console.error("Product error:", error);
      alert(error.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      discountPrice: product.discountPrice || "",
      image: product.image || "",
      category: product.category || "Fruit & Vegetables",
      stock: product.stock || "",
      rating: product.rating || "",
      unit: product.unit || "piece",
      vendorName: product.vendorName || "FreshCart Seller",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:6500/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete product");
      }

      alert("Product deleted successfully!");

      fetchProducts();
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Manage Products
        </h1>

        {/* Product Form */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            {editingId ? "Edit Product" : "Add Product"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >

            <input
              type="text"
              name="name"
              placeholder="Product name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="number"
              name="discountPrice"
              placeholder="Discount price"
              value={formData.discountPrice}
              onChange={handleChange}
              min="0"
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleChange}
              required
              min="0"
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="text"
              name="unit"
              placeholder="Unit (piece, kg, liter...)"
              value={formData.unit}
              onChange={handleChange}
              required
              className="border rounded-lg px-4 py-3"
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border rounded-lg px-4 py-3"
            >
              <option>Fruit & Vegetables</option>
              <option>Breakfast & Dairy</option>
              <option>Meat & Seafood</option>
              <option>Beverages</option>
              <option>Breads & Bakery</option>
            </select>

            <input
              type="text"
              name="vendorName"
              placeholder="Vendor name"
              value={formData.vendorName}
              onChange={handleChange}
              className="border rounded-lg px-4 py-3"
            />

            <textarea
              name="description"
              placeholder="Product description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="border rounded-lg px-4 py-3 md:col-span-2"
            />

            <div className="md:col-span-2 flex gap-3">

              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
              >
                {editingId ? "Update Product" : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>
        </div>

        {/* Products */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">
              Products ({products.length})
            </h2>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-500">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              No products found.
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4">Product</th>
                    <th className="text-left p-4">Category</th>
                    <th className="text-left p-4">Price</th>
                    <th className="text-left p-4">Stock</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {products.map((product) => (
                    <tr
                      key={product._id}
                      className="border-t"
                    >

                      <td className="p-4">
                        <div className="flex items-center gap-3">

                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-contain bg-gray-50 rounded-lg"
                          />

                          <span className="font-semibold text-gray-800">
                            {product.name}
                          </span>

                        </div>
                      </td>

                      <td className="p-4 text-sm text-gray-600">
                        {product.category}
                      </td>

                      <td className="p-4 font-semibold">
                        ৳{product.discountPrice || product.price}
                      </td>

                      <td className="p-4">
                        {product.stock}
                      </td>

                      <td className="p-4">

                        <div className="flex gap-2">

                          <button
                            onClick={() => handleEdit(product)}
                            className="bg-blue-100 text-blue-600 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-blue-200"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(product._id)}
                            className="bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-red-200"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Products;