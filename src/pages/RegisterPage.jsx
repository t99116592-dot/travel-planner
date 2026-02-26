import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Сырсөздөр дал келбейт!");
      return;
    }
    if (form.password.length < 6) {
      setError("Сырсөз кеминде 6 символ болушу керек!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = register(form.name, form.email, form.password);
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error);
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg mb-4">
            <span className="text-3xl">🌍</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Катталуу</h1>
          <p className="text-gray-500 mt-1">Саякат Пландаштыргычка кош келдиңиз!</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                👤 Толук аты-жөнү
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Айбек Токтосунов"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 bg-gray-50 focus:bg-white transition-colors outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                📧 Email дарек
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@mail.com"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 bg-gray-50 focus:bg-white transition-colors outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                🔒 Сырсөз
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Кеминде 6 символ"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 bg-gray-50 focus:bg-white transition-colors outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                🔒 Сырсөздү ырастоо
              </label>
              <input
                type="password"
                required
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="Кайра жазыңыз"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 bg-gray-50 focus:bg-white transition-colors outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:from-emerald-700 hover:to-teal-600 transition-all duration-200 disabled:opacity-60"
            >
              {loading ? "Катталуу..." : "✅ Катталуу"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Аккаунт бар беле?{" "}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Кирүү
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
