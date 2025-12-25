import { products, users } from "../data";

const InerHome = () => {
  const totalProducts = products.length;

  const lowStockCount =
    products.filter((p) => p.inStock === false || p.quantity <= 5).length || 0;

  const highestRatedProduct =
    products.reduce(
      (top, prod) => (prod.rating > (top?.rating || 0) ? prod : top),
      null
    ) || {};

  const mostExpensiveProduct =
    products.reduce(
      (exp, prod) => (prod.price > (exp?.price || 0) ? prod : exp),
      null
    ) || {};

  const brandSet = new Set(products.map((p) => p.brand));
  const totalBrands = brandSet.size;

  const topUsers = Array.isArray(users)
    ? [...users].sort((a, b) => (b.orders || 0) - (a.orders || 0)).slice(0, 3)
    : [];

  const categories = [
    {
      name: "Mens",
      display: "Men",
      items: products.filter(
        (p) => String(p.category).toLowerCase() === "mens"
      ).length,
    },
    {
      name: "Womens",
      display: "Women",
      items: products.filter(
        (p) => String(p.category).toLowerCase() === "womens"
      ).length,
    },
    {
      name: "Kids",
      display: "Kids",
      items: products.filter(
        (p) => String(p.category).toLowerCase() === "kids"
      ).length,
    },
  ];

  const formatINR = (amt) =>
    `₹${amt?.toLocaleString ? amt.toLocaleString("en-IN") : amt}`;

  return (
    <div className="text-white space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent mb-1">
          Clothing Dashboard
        </h1>
        <p className="text-gray-400 text-lg">
          Welcome! Get a stunning overview of your store's performance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Total Products</p>
          <h2 className="text-3xl font-bold mt-2 text-emerald-300">
            {totalProducts}
          </h2>
        </div>

        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Total Brands</p>
          <h2 className="text-3xl font-bold mt-2 text-fuchsia-400">
            {totalBrands}
          </h2>
        </div>

        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Low Stock</p>
          <h2 className="text-3xl font-bold mt-2 text-red-400">
            {lowStockCount}
          </h2>
        </div>

        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Highest Rated Product</p>
          {highestRatedProduct?.name ? (
            <>
              <h2 className="text-lg font-semibold mt-2 text-green-300">
                {highestRatedProduct.name}
              </h2>
              <p className="text-yellow-300 font-bold">
                ⭐ {highestRatedProduct.rating}
              </p>
            </>
          ) : (
            <h2 className="text-lg font-semibold mt-2">N/A</h2>
          )}
        </div>
      </div>

      {/* Extra Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Most Expensive Product</p>
          {mostExpensiveProduct?.name ? (
            <>
              <h3 className="text-lg font-semibold mt-2 text-fuchsia-300">
                {mostExpensiveProduct.name}
              </h3>
              <p className="text-pink-400 font-bold">
                {formatINR(mostExpensiveProduct.price)}
              </p>
            </>
          ) : (
            <h3 className="text-lg font-semibold mt-2">N/A</h3>
          )}
        </div>

        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Top User</p>
          {topUsers.length > 0 ? (
            <div className="flex items-center gap-4 mt-2">
              <img
                src={topUsers[0].avatar}
                alt={topUsers[0].name}
                className="w-12 h-12 rounded-full object-cover border border-white/20"
              />
              <div>
                <h3 className="text-lg font-semibold text-blue-400">
                  {topUsers[0].name}
                </h3>
                <p className="text-indigo-300 font-bold">
                  {topUsers[0].orders || 0} orders
                </p>
                <p className="text-gray-400 text-xs">
                  {topUsers[0].email}
                </p>
              </div>
            </div>
          ) : (
            <h3 className="text-lg font-semibold mt-2">N/A</h3>
          )}
        </div>

        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-5">
          <p className="text-gray-400 text-sm">Total Users</p>
          <h3 className="text-3xl font-bold mt-2 text-orange-300">
            {users?.length || 0}
          </h3>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-purple-300">
          Top Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const color =
              cat.name === "Mens"
                ? "text-blue-400"
                : cat.name === "Womens"
                ? "text-pink-400"
                : "text-green-400";

            return (
              <div
                key={cat.name}
                className="bg-slate-950/80 border border-white/10 rounded-2xl p-5"
              >
                <p className="text-gray-400 text-sm">{cat.display}</p>
                <h3 className={`text-2xl font-bold mt-2 ${color}`}>
                  {cat.items} items
                </h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Users Table */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-indigo-300">
          Top Users
        </h2>
        <div className="bg-slate-950/80 border border-white/10 rounded-2xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 text-indigo-400">
                <th className="text-left px-4 py-3">Avatar</th>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Rating</th>
              </tr>
            </thead>
            <tbody>
              {topUsers.length > 0 ? (
                topUsers.map((u) => (
                  <tr
                    key={u.id}
                    className="border-t border-white/10 hover:bg-slate-900/40 transition"
                  >
                    <td className="px-4 py-3">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="w-9 h-9 rounded-full object-cover border border-white/20"
                      />
                    </td>
                    <td className="px-4 py-3 font-semibold text-cyan-300">
                      {u.name}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {u.email}
                    </td>
                    <td className="px-4 py-3 text-yellow-400">
                      ⭐ {u.rating}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center text-gray-400 py-5 bg-slate-900/40"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InerHome;
