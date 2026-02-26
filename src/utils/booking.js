// ==========================================
// БРОНДОО ЛОГИКАСЫ (Mock Data)
// ==========================================

export const MOCK_HOTELS = [
  { id: "h1", name: "Hyatt Regency Bishkek", city: "Бишкек", stars: 5, pricePerNight: 120, image: "🏨", rating: 4.8, amenities: ["WiFi", "Pool", "Spa", "Restaurant"] },
  { id: "h2", name: "Jannat Regency", city: "Бишкек", stars: 4, pricePerNight: 75, image: "🏩", rating: 4.5, amenities: ["WiFi", "Restaurant", "Gym"] },
  { id: "h3", name: "Issyk-Kul Aurora", city: "Чолпон-Ата", stars: 4, pricePerNight: 90, image: "🏖️", rating: 4.6, amenities: ["WiFi", "Beach", "Pool", "Restaurant"] },
  { id: "h4", name: "Radisson Blu", city: "Алматы", stars: 5, pricePerNight: 150, image: "🏙️", rating: 4.9, amenities: ["WiFi", "Pool", "Spa", "Bar"] },
  { id: "h5", name: "Khan Tengri Hotel", city: "Каракол", stars: 3, pricePerNight: 45, image: "🏔️", rating: 4.2, amenities: ["WiFi", "Restaurant"] },
  { id: "h6", name: "Tian Shan Hotel", city: "Нарын", stars: 3, pricePerNight: 35, image: "⛺", rating: 4.0, amenities: ["WiFi", "Breakfast"] },
];

export const MOCK_FLIGHTS = [
  { id: "f1", from: "Бишкек (FRU)", to: "Стамбул (IST)", airline: "Turkish Airlines", departure: "08:30", arrival: "12:45", duration: "5ч 15м", price: 320, class: "Economy", stops: 0 },
  { id: "f2", from: "Бишкек (FRU)", to: "Дубай (DXB)", airline: "FlyDubai", departure: "14:00", arrival: "17:30", duration: "4ч 30м", price: 280, class: "Economy", stops: 0 },
  { id: "f3", from: "Бишкек (FRU)", to: "Москва (SVO)", airline: "Aeroflot", departure: "10:15", arrival: "13:00", duration: "4ч 45м", price: 195, class: "Economy", stops: 0 },
  { id: "f4", from: "Алматы (ALA)", to: "Бишкек (FRU)", airline: "Air Manas", departure: "09:00", arrival: "10:00", duration: "1ч 00м", price: 85, class: "Economy", stops: 0 },
  { id: "f5", from: "Бишкек (FRU)", to: "Пекин (PEK)", airline: "Air China", departure: "03:20", arrival: "11:40", duration: "6ч 20м", price: 410, class: "Economy", stops: 0 },
  { id: "f6", from: "Бишкек (FRU)", to: "Стамбул (IST)", airline: "Turkish Airlines", departure: "22:00", arrival: "02:20+1", duration: "5ч 20м", price: 560, class: "Business", stops: 0 },
];

// Бронь ID генерациялоо
export function generateBookingId(prefix) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
}

// Бронь статустарынын түстөрү
export const STATUS_COLORS = {
  confirmed: { bg: "bg-green-100", text: "text-green-800", label: "Тасталды" },
  pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Күтүүдө" },
  cancelled: { bg: "bg-red-100", text: "text-red-800", label: "Жокко чыгарылды" },
};

// Отелдерди шаар боюнча чыпкалоо
export function filterHotelsByCity(city) {
  if (!city) return MOCK_HOTELS;
  return MOCK_HOTELS.filter(h => h.city.toLowerCase().includes(city.toLowerCase()));
}

// Уча турган рейстерди издөө
export function searchFlights(from, to) {
  if (!from && !to) return MOCK_FLIGHTS;
  return MOCK_FLIGHTS.filter(f => {
    const matchFrom = from ? f.from.toLowerCase().includes(from.toLowerCase()) : true;
    const matchTo = to ? f.to.toLowerCase().includes(to.toLowerCase()) : true;
    return matchFrom && matchTo;
  });
}
