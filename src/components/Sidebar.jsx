import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

const navItems = [
  { to: "/dashboard", icon: "🏠", label: "Башкы бет" },
  { to: "/route", icon: "🗺️", label: "Маршрут" },
  { to: "/baggage", icon: "🧳", label: "Багаж" },
  { to: "/hotels", icon: "🏨", label: "Отелдер" },
  { to: "/flights", icon: "✈️", label: "Авиабилеттер" },
  { to: "/bookings", icon: "📋", label: "Брондоолорум" },
];

export default function Sidebar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-100 shadow-sm flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-md">
            <span className="text-xl">✈️</span>
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-sm leading-tight">Саякат</h2>
            <p className="text-xs text-gray-400">Пландаштыргыч</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold shadow">
            {currentUser?.avatar || "?"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">{currentUser?.name}</p>
            <p className="text-xs text-gray-400 truncate">{currentUser?.email}</p>
          </div>
          {currentUser?.role === "admin" && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">Admin</span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-4 mb-3">Меню</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-700 transition-all duration-200 font-medium"
        >
          <span className="text-lg">🚪</span>
          <span>Чыгуу</span>
        </button>
      </div>
    </aside>
  );
}
