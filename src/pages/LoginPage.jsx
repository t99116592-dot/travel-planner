import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const result = login(form.email, form.password);
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error);
      }
      setLoading(false);
    }, 600);
  };

  const fillDemo = (email, password) => {
    setForm({ email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg mb-4">
            <span className="text-3xl">✈️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Саякат</h1>
          <p className="text-gray-500 mt-1">Пландаштыргыч — Кирүү</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 bg-gray-50 focus:bg-white transition-colors outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:from-blue-700 hover:to-cyan-600 transition-all duration-200 disabled:opacity-60"
            >
              {loading ? "Текшерилүүдө..." : "🚀 Кирүү"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Каттоо жоку беле?{" "}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Катталуу
            </Link>
          </p>
        </div>

        {/* Demo accounts */}
        <div className="mt-6 bg-white/70 rounded-2xl p-5 border border-blue-100">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            🧪 Demo аккаунттар
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "Айбек (Admin)", email: "aibek@mail.com", pass: "aibek123" },
              { name: "Гүлнара", email: "gulnara@mail.com", pass: "gulnara123" },
              { name: "Бакыт", email: "bakyt@mail.com", pass: "bakyt123" },
              { name: "Назира", email: "nazira@mail.com", pass: "nazira123" },
            ].map((u) => (
              <button
                key={u.email}
                onClick={() => fillDemo(u.email, u.pass)}
                className="text-left px-3 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
              >
                <p className="text-xs font-semibold text-blue-800">{u.name}</p>
                <p className="text-xs text-blue-500">{u.email}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
