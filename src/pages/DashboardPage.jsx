import { useAuth } from "../hooks/useAuth.jsx";
import { useLocalStorage } from "../hooks/useLocalStorage.jsx";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const [routes] = useLocalStorage("tp_routes", []);
  const [items] = useLocalStorage("tp_baggage_items", []);
  const [bookings] = useLocalStorage("tp_bookings", []);

  const stats = [
    { icon: "🗺️", label: "Маршруттар", value: routes.length, color: "blue", to: "/route" },
    { icon: "🧳", label: "Багаж буюмдары", value: items.length, color: "purple", to: "/baggage" },
    { icon: "📋", label: "Брондоолор", value: bookings.length, color: "emerald", to: "/bookings" },
    {
      icon: "✅",
      label: "Тасталган",
      value: bookings.filter((b) => b.status === "confirmed").length,
      color: "green",
      to: "/bookings",
    },
  ];

  const colorMap = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    emerald: "from-emerald-500 to-emerald-600",
    green: "from-green-500 to-teal-500",
  };

  const recentBookings = bookings.slice(-3).reverse();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Кош келдиңиз, {currentUser?.name?.split(" ")[0]}! 👋
            </h1>
            <p className="mt-1 opacity-90">
              Саякатыңызды пландаштырып, кыялыңызды чындыкка айлантыңыз!
            </p>
          </div>
          <div className="text-6xl opacity-30">✈️</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.to} className="card-hover">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm h-full">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[stat.color]} flex items-center justify-center text-2xl shadow-md mb-3`}
              >
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Quick links */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4 text-lg">⚡ Тез иш-аракеттер</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { to: "/route", icon: "🗺️", label: "Маршрут кош", color: "blue" },
              { to: "/baggage", icon: "🧳", label: "Багаж кош", color: "purple" },
              { to: "/hotels", icon: "🏨", label: "Отель брондо", color: "orange" },
              { to: "/flights", icon: "✈️", label: "Билет брондо", color: "cyan" },
            ].map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all gap-2 text-center"
              >
                <span className="text-2xl">{a.icon}</span>
                <span className="text-xs font-semibold text-gray-600">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent bookings */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 text-lg">📋 Акыркы брондоолор</h2>
            <Link to="/bookings" className="text-sm text-blue-600 hover:underline font-medium">
              Баары →
            </Link>
          </div>
          {recentBookings.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <span className="text-4xl block mb-2">📭</span>
              <p className="text-sm">Брондоолор жок</p>
              <Link to="/hotels" className="text-blue-600 text-sm font-medium hover:underline mt-1 inline-block">
                Отель же билет брондоңуз
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentBookings.map((b) => (
                <div key={b.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-2xl">{b.type === "hotel" ? "🏨" : "✈️"}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{b.name}</p>
                    <p className="text-xs text-gray-400">{b.date}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      b.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {b.status === "confirmed" ? "Тасталды" : "Күтүүдө"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
        <h2 className="font-bold text-amber-800 mb-3">💡 Саякатчынын кеңеши</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-amber-700">
          <div className="flex items-start gap-2">
            <span>🎒</span>
            <span>Баруудан 3 күн мурун багажыңыздын салмагын текшериңиз</span>
          </div>
          <div className="flex items-start gap-2">
            <span>🏨</span>
            <span>Отелди мүмкүн болушунча эрте брондоңуз — арзаныраак болот</span>
          </div>
          <div className="flex items-start gap-2">
            <span>📄</span>
            <span>Паспортуңуздун мөөнөтүн текшерүүнү унутпаңыз</span>
          </div>
        </div>
      </div>
    </div>
  );
}
