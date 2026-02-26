// ==========================================
// БАГАЖ САЛМАГЫН ЭСЕПТӨӨ ЛОГИКАСЫ
// ==========================================

export const AIRLINE_LIMITS = {
  economy: { carry_on: 7, checked: 23 },
  business: { carry_on: 10, checked: 32 },
  first: { carry_on: 15, checked: 40 },
};

export const ITEM_CATEGORIES = [
  { id: "clothing", label: "Кийим-кече", icon: "👕", avgWeight: 0.3 },
  { id: "shoes", label: "Бут кийим", icon: "👟", avgWeight: 0.8 },
  { id: "electronics", label: "Электроника", icon: "💻", avgWeight: 1.2 },
  { id: "toiletries", label: "Гигиена буюмдары", icon: "🧴", avgWeight: 0.2 },
  { id: "documents", label: "Документтер", icon: "📄", avgWeight: 0.05 },
  { id: "food", label: "Тамак-аш", icon: "🍎", avgWeight: 0.5 },
  { id: "medicine", label: "Дары-дармек", icon: "💊", avgWeight: 0.1 },
  { id: "accessories", label: "Аксессуарлар", icon: "🎒", avgWeight: 0.4 },
  { id: "other", label: "Башка", icon: "📦", avgWeight: 0.3 },
];

// Жалпы салмакты эсептөө
export function calculateTotalWeight(items) {
  return items.reduce((sum, item) => {
    return sum + (parseFloat(item.weight) || 0) * (parseInt(item.quantity) || 1);
  }, 0);
}

// Салмак статусу
export function getWeightStatus(totalWeight, limit) {
  const percentage = (totalWeight / limit) * 100;
  if (percentage <= 70) return { status: "safe", color: "green", label: "Коопсуз" };
  if (percentage <= 90) return { status: "warning", color: "yellow", label: "Эскертүү" };
  if (percentage <= 100) return { status: "danger", color: "orange", label: "Чек жакын" };
  return { status: "over", color: "red", label: "Чектен ашты!" };
}

// Артыкча салмак акысын эсептөө
export function calculateOverweightFee(totalWeight, limit, feePerKg = 15) {
  const overweight = Math.max(0, totalWeight - limit);
  return {
    overweight: Math.round(overweight * 100) / 100,
    fee: Math.round(overweight * feePerKg * 100) / 100,
  };
}

// Буюм ID генерациялоо
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
