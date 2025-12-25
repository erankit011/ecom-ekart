import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const HomeSidebar = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (storedUser.email) {
      setUserEmail(storedUser.email);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg ${
      isActive ? "bg-slate-800" : "hover:bg-slate-800"
    }`;

  return (
    <div className="w-64 bg-slate-950/80 border-r overflow-hidden border-white/10 p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-6">Ecom Admin</h1>

      <div className="bg-slate-900 p-3 rounded-lg text-sm mb-6">
        Logged in as:
        <p className="font-semibold">{userEmail || "User"}</p>
      </div>

      <nav className="space-y-2 flex-1">
        <NavLink to="/home" end className={linkClass}>Home</NavLink>
        <NavLink to="/home/products" className={linkClass}>Products</NavLink>
        <NavLink to="/home/users" className={linkClass}>Users</NavLink>
      </nav>

      <button 
        onClick={handleLogout}
        className="bg-white text-black py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default HomeSidebar;
