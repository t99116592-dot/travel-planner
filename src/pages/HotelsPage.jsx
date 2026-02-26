import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.jsx";
import { MOCK_HOTELS, filterHotelsByCity, generateBookingId } from "../utils/booking.js";

export default function HotelsPage() {
  const [bookings, setBookings] = useLocalStorage("tp_bookings", []);
  const [cityFilter, setCityFilter] = useState("");
  const [starsFilter, setStarsFilter] = useState(0);
  const [modal, setModal] = useState(null); // selected hotel
  const [bookForm, setBookForm] = useState({ checkIn: "", checkOut: "", guests: 1 });
  const [success, setSuccess] = useState("");

  const cities = [...new Set(MOCK_HOTELS.map((h) => h.city))];

  const filtered = MOCK_HOTELS
    .filter((h) => cityFilter ? h.city === cityFilter : true)
    .filter((h) => starsFilter ? h.stars >= starsFilter : true);

  const getNights = () => {
    if (!bookForm.checkIn || !bookForm.checkOut) return 0;
    return Math.max(0, Math.ceil((new Date(bookForm.checkOut) - new Date(bookForm.checkIn)) / (1000 * 60 * 60 * 24)));
  };

  const totalPrice = modal ? getNights() * modal.pricePerNight * bookForm.guests : 0;

  const handleBook = (e) => {
    e.preventDefault();
    const booking = {
      id: generateBookingId("HTL"),
      type: "hotel",
      name: modal.name,
      city: modal.city,
      checkIn: bookForm.checkIn,
      checkOut: bookForm.checkOut,
      guests: bookForm.guests,
      nights: getNights(),
      price: totalPrice,
      pricePerNight: modal.pricePerNight,
      stars: modal.stars,
      status: "confirmed",
      date: new Date().toLocaleDateString("ky-KG"),
    };
    setBookings([...bookings, booking]);
    setSuccess(`"${modal.name}" отели ийгиликтүү брондолду!`);
    setModal(null);
    setBookForm({ checkIn: "", checkOut: "", guests: 1 });
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">🏨 Отелдер</h1>
        <p className="text-gray-500 text-sm mt-1">Саякатыңыз үчүн жакшы отель тандаңыз</p>
      </div>

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 font-medium flex items-center gap-2">
          <span>✅</span> {success}
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 outline-none">
          <option value="">🌍 Бардык шаарлар</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-500">Жылдыздар:</span>
          {[0, 3, 4, 5].map((s) => (
            <button key={s} onClick={() => setStarsFilter(s)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                starsFilter === s ? "border-amber-400 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}>
              {s === 0 ? "Баары" : "★".repeat(s) + "+"}
            </button>
          ))}
        </div>
      </div>

      {/* Hotel grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((hotel) => (
          <div key={hotel.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm card-hover overflow-hidden">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-8 text-center">
              <span className="text-5xl">{hotel.image}</span>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-gray-800">{hotel.name}</h3>
                  <p className="text-sm text-gray-500">📍 {hotel.city}</p>
                </div>
                <span className="text-amber-400 text-sm font-bold">{"★".repeat(hotel.stars)}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                  ⭐ {hotel.rating}
                </span>
                {hotel.amenities.slice(0, 2).map((a) => (
                  <span key={a} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{a}</span>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4">
                <div>
                  <span className="text-2xl font-bold text-blue-700">${hotel.pricePerNight}</span>
                  <span className="text-gray-400 text-sm"> / түн</span>
                </div>
                <button onClick={() => setModal(hotel)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all">
                  Брондоо
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-gray-800 text-lg">🏨 {modal.name}</h2>
                <button onClick={() => setModal(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>
              <p className="text-gray-500 text-sm mt-1">📍 {modal.city} · {"★".repeat(modal.stars)}</p>
            </div>
            <form onSubmit={handleBook} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">📅 Кирүү</label>
                  <input required type="date" value={bookForm.checkIn}
                    onChange={(e) => setBookForm({ ...bookForm, checkIn: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">📅 Чыгуу</label>
                  <input required type="date" value={bookForm.checkOut}
                    onChange={(e) => setBookForm({ ...bookForm, checkOut: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">👥 Мейман саны</label>
                <input type="number" min="1" max="10" value={bookForm.guests}
                  onChange={(e) => setBookForm({ ...bookForm, guests: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 outline-none" />
              </div>
              {getNights() > 0 && (
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <p className="text-sm text-blue-700">
                    🌙 <strong>{getNights()} түн</strong> × ${modal.pricePerNight} × {bookForm.guests} мейман
                  </p>
                  <p className="text-2xl font-bold text-blue-800 mt-1">${totalPrice} ЖАЛПЫ</p>
                </div>
              )}
              <div className="flex gap-3">
                <button type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">
                  ✅ Брондоо
                </button>
                <button type="button" onClick={() => setModal(null)}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                  Жокко чыгаруу
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
