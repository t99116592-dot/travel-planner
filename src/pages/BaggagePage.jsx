import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.jsx";
import {
  calculateTotalWeight, getWeightStatus, calculateOverweightFee,
  AIRLINE_LIMITS, ITEM_CATEGORIES, generateId
} from "../utils/baggage.js";

export default function BaggagePage() {
  const [items, setItems] = useLocalStorage("tp_baggage_items", []);
  const [ticketClass, setTicketClass] = useLocalStorage("tp_ticket_class", "economy");
  const [baggageType, setBaggageType] = useLocalStorage("tp_baggage_type", "checked");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", category: "clothing", weight: "", quantity: "1", packed: false });

  const limit = AIRLINE_LIMITS[ticketClass][baggageType];
  const totalWeight = calculateTotalWeight(items);
  const weightStatus = getWeightStatus(totalWeight, limit);
  const { overweight, fee } = calculateOverweightFee(totalWeight, limit);
  const percentage = Math.min((totalWeight / limit) * 100, 100);

  const barColor = {
    safe: "bg-green-500",
    warning: "bg-yellow-400",
    danger: "bg-orange-500",
    over: "bg-red-500",
  }[weightStatus.status];

  const handleAdd = (e) => {
    e.preventDefault();
    setItems([...items, { id: generateId(), ...form, packed: false }]);
    setForm({ name: "", category: "clothing", weight: "", quantity: "1", packed: false });
    setShowForm(false);
  };

  const togglePacked = (id) => {
    setItems(items.map((i) => i.id === id ? { ...i, packed: !i.packed } : i));
  };

  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const packedCount = items.filter((i) => i.packed).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🧳 Багаж Калькулятору</h1>
          <p className="text-gray-500 text-sm mt-1">Буюмдарыңызды кошуп, салмакты эсептеңиз</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">
          {showForm ? "✕ Жабуу" : "+ Буюм кошуу"}
        </button>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <h2 className="font-bold text-gray-700 mb-4">⚙️ Авиа класс жана багаж түрү</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Класс</label>
            <div className="flex gap-2">
              {Object.keys(AIRLINE_LIMITS).map((cls) => (
                <button key={cls} onClick={() => setTicketClass(cls)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                    ticketClass === cls ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}>
                  {cls === "economy" ? "Эконом" : cls === "business" ? "Бизнес" : "Биринчи"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Багаж</label>
            <div className="flex gap-2">
              {[{ k: "carry_on", label: "Кол багаж" }, { k: "checked", label: "Текшерилген" }].map((b) => (
                <button key={b.k} onClick={() => setBaggageType(b.k)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                    baggageType === b.k ? "border-purple-500 bg-purple-50 text-purple-700" : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}>
                  {b.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-200">
              <p className="text-xs text-gray-500">Чек</p>
              <p className="text-2xl font-bold text-gray-800">{limit} кг</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weight gauge */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-800 text-lg">⚖️ Жалпы салмак</h2>
          <div className="text-right">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${
              weightStatus.status === "safe" ? "bg-green-100 text-green-700" :
              weightStatus.status === "warning" ? "bg-yellow-100 text-yellow-700" :
              weightStatus.status === "over" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
            }`}>
              {weightStatus.label}
            </span>
          </div>
        </div>

        <div className="flex items-end gap-4 mb-3">
          <span className="text-5xl font-bold text-gray-800">{totalWeight.toFixed(2)}</span>
          <span className="text-2xl text-gray-400 pb-1">/ {limit} кг</span>
        </div>

        <div className="w-full bg-gray-100 rounded-full h-5 overflow-hidden">
          <div className={`h-5 rounded-full weight-bar ${barColor}`} style={{ width: `${percentage}%` }} />
        </div>
        <p className="text-sm text-gray-500 mt-2">{percentage.toFixed(1)}% колдонулду</p>

        {weightStatus.status === "over" && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="font-bold text-red-700">⚠️ Чектен ашты!</p>
            <p className="text-red-600 text-sm mt-1">
              Артыкча: <strong>{overweight} кг</strong> — Болжолдуу айып: <strong>${fee}</strong>
            </p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500">Буюмдар</p>
            <p className="text-xl font-bold text-gray-800">{items.length}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-3 text-center">
            <p className="text-xs text-green-600">Жыйналды</p>
            <p className="text-xl font-bold text-green-700">{packedCount}</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-3 text-center">
            <p className="text-xs text-orange-600">Калды</p>
            <p className="text-xl font-bold text-orange-700">{items.length - packedCount}</p>
          </div>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-md">
          <h2 className="font-bold text-gray-800 mb-4 text-lg">➕ Буюм кошуу</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">📦 Буюмдун аты</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Мис: Кийим" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">🏷️ Категория</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none">
                  {ITEM_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">⚖️ Салмак (кг)</label>
                <input required type="number" step="0.01" min="0.01" value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: e.target.value })}
                  placeholder="0.5" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">🔢 Саны</label>
                <input type="number" min="1" value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white outline-none" />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">
                ✅ Кошуу
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="px-6 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                Жокко чыгаруу
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Items list */}
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
          <span className="text-6xl block mb-4">🧳</span>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Багаж бош</h3>
          <p className="text-gray-400">Буюмдарды кошуп баштаңыз!</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-800">📦 Буюмдар тизмеси</h2>
            <button onClick={() => { if(confirm("Бардык буюмдарды өчүрөсүзбү?")) setItems([]); }}
              className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors">
              Баарын тазалоо
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {items.map((item) => {
              const cat = ITEM_CATEGORIES.find((c) => c.id === item.category) || ITEM_CATEGORIES[0];
              const itemWeight = (parseFloat(item.weight) || 0) * (parseInt(item.quantity) || 1);
              return (
                <div key={item.id} className={`flex items-center gap-4 px-6 py-4 transition-colors ${item.packed ? "bg-green-50" : "hover:bg-gray-50"}`}>
                  <input type="checkbox" checked={item.packed} onChange={() => togglePacked(item.id)}
                    className="w-5 h-5 rounded border-gray-300 text-green-500 cursor-pointer" />
                  <span className="text-2xl">{cat.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold ${item.packed ? "line-through text-gray-400" : "text-gray-800"}`}>
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400">{cat.label} · x{item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-700">{itemWeight.toFixed(2)} кг</p>
                    <p className="text-xs text-gray-400">{item.weight} кг × {item.quantity}</p>
                  </div>
                  <button onClick={() => deleteItem(item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors text-lg">🗑️</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
