import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.jsx";
import { STATUS_COLORS } from "../utils/booking.js";

export default function BookingsPage() {
  const [bookings, setBookings] = useLocalStorage("tp_bookings", []);
  const [filter, setFilter] = useState("all");

  const filtered = bookings.filter((b) => {
    if (filter === "all") return true;
    return b.type === filter;
  }).reverse();

  const totalSpent = bookings.reduce((s, b) => s + (parseFloat(b.price) || 0), 0);
  const hotels = bookings.filter((b) => b.type === "hotel");
  const flights = bookings.filter((b) => b.type === "flight");

  const cancelBooking = (id) => {
    if (confirm("Брондоону жокко чыгарасызбы?")) {
      setBookings(bookings.map((b) => b.id === id ? { ...b, status: "cancelled" } : b));
    }
  };

  const deleteBooking = (id) => {
    if (confirm("Брондоону өчүрөсүзбү?")) {
      setBookings(bookings.filter((b) => b.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">📋 Брондоолорум</h1>
        <p className="text-gray-500 text-sm mt-1">Бардык брондоолоруңузду бул жерден башкарыңыз</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white shadow-md">
          <p className="text-blue-100 text-sm">Жалпы жумшалды</p>
          <p className="text-3xl font-bold mt-1">${totalSpent.toFixed(0)}</p>
          <p className="text-blue-200 text-xs mt-1">{bookings.length} брондоо</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm">🏨 Отелдер</p>
          <p className="text-3xl font-bold mt-1 text-gray-800">{hotels.length}</p>
          <p className="text-gray-400 text-xs mt-1">
            ${hotels.reduce((s, b) => s + (parseFloat(b.price) || 0), 0).toFixed(0)} жалпы
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm">✈️ Учуштар</p>
          <p className="text-3xl font-bold mt-1 text-gray-800">{flights.length}</p>
          <p className="text-gray-400 text-xs mt-1">
            ${flights.reduce((s, b) => s + (parseFloat(b.price) || 0), 0).toFixed(0)} жалпы
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {[{ v: "all", label: "Баары" }, { v: "hotel", label: "🏨 Отелдер" }, { v: "flight", label: "✈️ Учуштар" }].map((f) => (
          <button key={f.v} onClick={() => setFilter(f.v)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
              filter === f.v ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-500 hover:border-gray-300"
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Bookings list */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
          <span className="text-6xl block mb-4">📭</span>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Брондоолор жок</h3>
          <p className="text-gray-400">Отель же авиабилет брондоп баштаңыз!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => {
            const sc = STATUS_COLORS[b.status] || STATUS_COLORS.pending;
            return (
              <div key={b.id} className={`bg-white rounded-2xl p-5 border shadow-sm card-hover ${
                b.status === "cancelled" ? "border-red-100 opacity-70" : "border-gray-100"
              }`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center text-2xl flex-shrink-0">
                    {b.type === "hotel" ? "🏨" : "✈️"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div>
                        <h3 className="font-bold text-gray-800">{b.name}</h3>
                        <p className="text-xs text-gray-400 font-mono mt-0.5">{b.id}</p>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                        {sc.label}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      {b.type === "hotel" ? (
                        <>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-400">Кирүү</p>
                            <p className="font-semibold text-gray-700">{b.checkIn}</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-400">Чыгуу</p>
                            <p className="font-semibold text-gray-700">{b.checkOut}</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-400">Түндөр</p>
                            <p className="font-semibold text-gray-700">{b.nights} түн</p>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-2">
                            <p className="text-xs text-blue-400">Баасы</p>
                            <p className="font-bold text-blue-700">${b.price}</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-400">Учат</p>
                            <p className="font-semibold text-gray-700">{b.departure}</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-400">Келет</p>
                            <p className="font-semibold text-gray-700">{b.arrival}</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-2">
                            <p className="text-xs text-gray-400">Жолоочу</p>
                            <p className="font-semibold text-gray-700">{b.passengers}</p>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-2">
                            <p className="text-xs text-blue-400">Баасы</p>
                            <p className="font-bold text-blue-700">${b.price}</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 justify-end">
                  {b.status !== "cancelled" && (
                    <button onClick={() => cancelBooking(b.id)}
                      className="px-4 py-1.5 text-xs font-semibold text-orange-600 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors">
                      Жокко чыгаруу
                    </button>
                  )}
                  <button onClick={() => deleteBooking(b.id)}
                    className="px-4 py-1.5 text-xs font-semibold text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                    Өчүрүү 🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
