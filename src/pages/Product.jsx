import { useState } from "react";
import { products } from "../data";

const Product = () => {
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const brands = ["All", ...new Set(products.map((p) => p.brand))];
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const brandMatch = brand === "All" || product.brand === brand;
    const categoryMatch =
      category === "All" || product.category === category;
    const priceMatch =
      price === "All" ||
      (price === "0-500" && product.price <= 500) ||
      (price === "500-1000" &&
        product.price > 500 &&
        product.price <= 1000) ||
      (price === "1000+" && product.price > 1000);

    return brandMatch && categoryMatch && priceMatch;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="text-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="text-gray-400">
          Browse and filter products ({filteredProducts.length} products)
        </p>
      </div>
      <h1 className="text-xl font-bold mb-2">Filters</h1>
      <div className="bg-slate-950/70 border border-white/10 rounded-xl p-5 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <p className="text-sm text-gray-400 mb-1">Brand</p>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full bg-slate-900 p-3 rounded-lg outline-none"
          >
            {brands.map((b) => (
              <option key={b} value={b}>
                {b === "All" ? "All Brands" : b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-1">Category</p>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-900 p-3 rounded-lg outline-none"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? "All Categories" : c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-1">Price Range</p>
          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full bg-slate-900 p-3 rounded-lg outline-none"
          >
            <option value="All">All Prices</option>
            <option value="0-500">Below ₹500</option>
            <option value="500-1000">₹500 - ₹1000</option>
            <option value="1000+">Above ₹1000</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="bg-slate-950/80 border border-white/10 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover"
              />
              <span className="absolute top-2 left-2 bg-black/70 text-xs px-2 py-1 rounded">
                {product.brand}
              </span>
            </div>

            <div className="p-4 space-y-2">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-400 text-sm">{product.category}</p>

              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">₹{product.price}</span>
                <span className="text-yellow-400">⭐ {product.rating}</span>
              </div>

              <p
                className={`text-sm ${product.inStock ? "text-green-400" : "text-red-400"
                  }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>

              <button
                disabled={!product.inStock}
                className={`w-full mt-3 py-2 rounded-lg font-semibold transition
                  ${product.inStock
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-gray-600 text-gray-300 cursor-not-allowed"
                  }`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center mt-8 space-x-6">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <span className="text-white text-sm font-medium">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>

    </div>
  );
};

export default Product;
