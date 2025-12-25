import { useState } from "react";
import { users } from "../data";

const Users = () => {
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchRating =
      rating === "all" || Math.floor(user.rating) === Number(rating);

    return matchSearch && matchRating;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="text-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Users</h1>
        <p className="text-gray-400">
          Manage and filter users ({filteredUsers.length} users)
        </p>
      </div>
        <h1 className="text-xl font-bold mb-2">Filters</h1>
      <div className="bg-slate-950/80 border border-white/10 rounded-xl p-5 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <select

          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="bg-slate-900 p-3 rounded-lg outline-none w-full"
        >
          <option value="all">All Ratings</option>
          <option value="5">5 Star</option>
          <option value="4">4 Star</option>
          <option value="3">3 Star</option>
          <option value="2">2 Star</option>
          <option value="1">1 Star</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentUsers.map((user) => (
          <div
            key={user.id}
            className="bg-slate-950/80 border border-white/10 rounded-2xl p-5 hover:border-indigo-500/40 transition"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-14 h-14 rounded-full object-cover border border-white/20"
              />
              <div>
                <h3 className="text-lg font-semibold">{user.name}</h3>
                <p className="text-yellow-400 text-sm">⭐ {user.rating}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-gray-300">
              <p>📧 {user.email}</p>
              <p>📱 {user.phone}</p>
              <p>📦 {user.orders} orders</p>
              <p>📅 Joined {user.joined}</p>
            </div>
          </div>
        ))}

        {filteredUsers.length === 0 && (
          <p className="col-span-full text-center text-gray-400">
            No users found.
          </p>
        )}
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

export default Users;
