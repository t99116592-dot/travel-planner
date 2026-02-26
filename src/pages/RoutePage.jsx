import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.jsx";
import { generateId } from "../utils/baggage.js";

const TRANSPORT_OPTIONS = [
  { value: "flight", label: "Учак", icon: "✈️" },
  { value: "train", label: "Поезд", icon: "🚂" },
  { value: "bus", label: "Автобус", icon: "🚌" },
  { value: "car", label: "Унаа", icon: "🚗" },
  { value: "ship", label: "Кеме", icon: "🚢" },
];

export default function RoutePage() {
  const [routes, setRoutes] = useLocalStorage("tp_routes", []);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    from: "", to: "", date: "", returnDate: "", transport: "flight", notes: "", budget: ""
  });

  const resetForm = () => {
    setForm({ from: "", to: "", date: "", returnDate: "", transport: "flight", notes: "", budget: "" });
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setRoutes(routes.map((r) => r.id === editId ? { ...r, ...form } : r));
    } else {
      setRoutes([...routes, { id: generateId(), ...form, createdAt: new Date().toISOString() }]);
    }
    resetForm();
  };

  const handleEdit = (route) => {
    setForm({
      from: route.from, to: route.to, date: route.date,
      returnDate: route.returnDate || "", transport: route.transport,
      notes: route.notes || "", budget: route.budget || ""
    });
    setEditId(route.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (confirm("Маршрутту өчүрөсүзбү?")) {
      setRoutes(routes.filter((r) => r.id !== id));
    }
  };

  const getTransport = (v) => TRANSPORT_OPTIONS.find((t) => t.value === v) || TRANSPORT_OPTIONS[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🗺️ Маршруттар</h1>
          <p className="text-gray-500 text-sm mt-1">Саякат маршруттарыңызды пландаштырыңыз</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditId(null); }}
          className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
        >
          {showForm ? "✕ Жабуу" : "+ Маршрут кошуу"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-md">
          <h2 className="font-bold text-gray-800 mb-5 text-lg">
            {editId ? "✏️ Маршрутту өзгөртүү" : "➕ Жаңы маршрут"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">🛫 Каяктан</label>
                <input required value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })}
                  placeholder="Мис: Бишкек" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">🛬 Кайда</label>
                <input required value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })}
                  placeholder="Мис: Стамбул" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">📅 Жөнөө күнү</label>
                <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">📅 Кайтуу күнү</label>
                <input type="date" value={form.returnDate} onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">🚗 Транспорт</label>
                <select value={form.transport} onChange={(e) => setForm({ ...form, transport: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors">
                  {TRANSPORT_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>{t.icon} {t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">💰 Бюджет ($)</label>
                <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  placeholder="0" min="0" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">📝 Эскертме</label>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Кошумча маалымат..." rows={2}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none transition-colors resize-none" />
            </div>
            <div className="flex gap-3">
              <button type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">
                {editId ? "💾 Сактоо" : "✅ Кошуу"}
              </button>
              <button type="button" onClick={resetForm}
                className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                Жокко чыгаруу
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Route cards */}
      {routes.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
          <span className="text-6xl block mb-4">🗺️</span>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Маршрут жок</h3>
          <p className="text-gray-400 mb-5">Биринчи маршрутуңузду кошуп, саякатыңызды баштаңыз!</p>
          <button onClick={() => setShowForm(true)}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">
            + Маршрут кошуу
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {routes.map((route, idx) => {
            const transport = getTransport(route.transport);
            const daysCount = route.returnDate && route.date
              ? Math.ceil((new Date(route.returnDate) - new Date(route.date)) / (1000 * 60 * 60 * 24))
              : null;
            return (
              <div key={route.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm card-hover">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-xl flex-shrink-0">
                    {transport.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-gray-800 text-lg">
                        {route.from} <span className="text-blue-400 mx-1">→</span> {route.to}
                      </h3>
                      <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-semibold border border-blue-100">
                        {transport.label}
                      </span>
                      {daysCount && (
                        <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full font-semibold border border-emerald-100">
                          {daysCount} күн
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                      <span>📅 {route.date}</span>
                      {route.returnDate && <span>🔄 {route.returnDate}</span>}
                      {route.budget && <span>💰 ${route.budget}</span>}
                    </div>
                    {route.notes && (
                      <p className="mt-2 text-sm text-gray-500 italic bg-gray-50 px-3 py-1.5 rounded-lg">
                        📝 {route.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => handleEdit(route)}
                      className="p-2 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors" title="Өзгөртүү">✏️</button>
                    <button onClick={() => handleDelete(route.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors" title="Өчүрүү">🗑️</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
