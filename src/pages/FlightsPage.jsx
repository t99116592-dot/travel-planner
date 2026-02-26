import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.jsx";
import { MOCK_FLIGHTS, searchFlights, generateBookingId } from "../utils/booking.js";

export default function FlightsPage() {
  const [bookings, setBookings] = useLocalStorage("tp_bookings", []);
  const [search, setSearch] = useState({ from: "", to: "", date: "", passengers: 1 });
  const [results, setResults] = useState(MOCK_FLIGHTS);
  const [searched, setSearched] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setResults(searchFlights(search.from, search.to));
    setSearched(true);
  };

  const handleBook = (flight) => {
    const total = flight.price * search.passengers;
    const booking = {
      id: generateBookingId("FLT"),
      type: "flight",
      name: `${flight.from} → ${flight.to}`,
      airline: flight.airline,
      departure: flight.departure,
      arrival: flight.arrival,
      duration: flight.duration,
      class: flight.class,
      passengers: search.passengers,
      price: total,
      date: search.date || new Date().toLocaleDateString("ky-KG"),
      travelDate: search.date,
      status: "confirmed",
    };
    setBookings([...bookings, booking]);
    setSuccess(`${flight.airline} авиакомпаниясынын билети ийгиликтүү брондолду!`);
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">✈️ Авиабилеттер</h1>
        <p className="text-gray-500 text-sm mt-1">Рейстерди издеңиз жана брондоңуз</p>
      </div>

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 font-medium flex items-center gap-2">
          <span>✅</span> {success}
        </div>
      )}

      {/* Search */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h2 className="font-bold text-gray-800 mb-4">🔍 Рейс издөө</h2>
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-1">
            <label className="block text-xs font-bold text-gray-600 mb-1">🛫 Каяктан</label>
            <input value={search.from} onChange={(e) => setSearch({ ...search, from: e.target.value })}
              placeholder="Мис: Бишкек" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 outline-none text-sm" />
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-bold text-gray-600 mb-1">🛬 Кайда</label>
            <input value={search.to} onChange={(e) => setSearch({ ...search, to: e.target.value })}
              placeholder="Мис: Стамбул" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 outline-none text-sm" />
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-bold text-gray-600 mb-1">📅 Күнү</label>
            <input type="date" value={search.date} onChange={(e) => setSearch({ ...search, date: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 outline-none text-sm" />
          </div>
          <div className="lg:col-span-1">
            <label className="block text-xs font-bold text-gray-600 mb-1">👥 Жолоочулар</label>
            <input type="number" min="1" max="9" value={search.passengers}
              onChange={(e) => setSearch({ ...search, passengers: parseInt(e.target.value) || 1 })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 outline-none text-sm" />
          </div>
          <div className="flex items-end">
            <button type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all text-sm">
              🔍 Издөө
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-800">
            {searched ? `${results.length} рейс табылды` : "Бардык рейстер"}
          </h2>
          {searched && (
            <button onClick={() => { setResults(MOCK_FLIGHTS); setSearched(false); setSearch({ from: "", to: "", date: "", passengers: 1 }); }}
              className="text-sm text-blue-600 hover:underline font-medium">
              Тазалоо ✕
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
            <span className="text-5xl block mb-3">😔</span>
            <p className="text-gray-600 font-semibold">Рейс табылган жок</p>
            <p className="text-gray-400 text-sm mt-1">Башка маршрут менен издеп көрүңүз</p>
          </div>
        ) : (
          results.map((flight) => (
            <div key={flight.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm card-hover">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✈️</span>
                    <div>
                      <p className="font-bold text-gray-800">{flight.airline}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        flight.class === "Business" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-600"
                      }`}>
                        {flight.class}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-2 flex items-center gap-4 flex-1">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">{flight.departure}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{flight.from}</p>
                  </div>
                  <div className="flex-1 flex flex-col items-center">
                    <p className="text-xs text-gray-400 mb-1">{flight.duration}</p>
                    <div className="w-full flex items-center gap-1">
                      <div className="flex-1 h-px bg-gray-300" />
                      <span className="text-blue-500 text-sm">✈</span>
                      <div className="flex-1 h-px bg-gray-300" />
                    </div>
                    <p className="text-xs text-green-600 mt-1">
                      {flight.stops === 0 ? "Түз рейс" : `${flight.stops} транзит`}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">{flight.arrival}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{flight.to}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:flex-col md:items-end">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-700">${flight.price * search.passengers}</p>
                    <p className="text-xs text-gray-400">{search.passengers > 1 ? `${search.passengers} жолоочу` : "1 жолоочу"}</p>
                  </div>
                  <button onClick={() => handleBook(flight)}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all whitespace-nowrap">
                    Брондоо
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
