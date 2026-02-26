# ✈️ Саякат Пландаштыргыч

**Vite + React + Tailwind CSS + Flowbite + localStorage**

Курстук иш — Саякат пландаштыруу веб-тиркемеси.

---

## 🚀 Баштоо

```bash
# 1. Зависимостьтерди орнотуу
npm install

# 2. Иштетүү (dev режим)
npm run dev

# 3. Сайт: http://localhost:5173
```

---

## 👤 Demo аккаунттар

| Аты-жөнү | Email | Сырсөз | Роль |
|-----------|-------|--------|------|
| Айбек Токтосунов | aibek@mail.com | aibek123 | Admin |
| Гүлнара Асанова | gulnara@mail.com | gulnara123 | User |
| Бакыт Жумабеков | bakyt@mail.com | bakyt123 | User |
| Назира Кожобекова | nazira@mail.com | nazira123 | User |

---

## 📁 Долбоор структурасы

```
travel-planner/
├── src/
│   ├── components/
│   │   ├── Layout.jsx        # Негизги макет (sidebar + outlet)
│   │   └── Sidebar.jsx       # Навигация панели
│   ├── pages/
│   │   ├── LoginPage.jsx     # Кирүү беттеги
│   │   ├── RegisterPage.jsx  # Катталуу беттеги
│   │   ├── DashboardPage.jsx # Башкы бет
│   │   ├── RoutePage.jsx     # Маршрут пландаштыруу
│   │   ├── BaggagePage.jsx   # Багаж калькулятору
│   │   ├── HotelsPage.jsx    # Отел брондоо
│   │   ├── FlightsPage.jsx   # Авиабилет брондоо
│   │   └── BookingsPage.jsx  # Брондоолор тизмеси
│   ├── hooks/
│   │   ├── useAuth.js        # Аутентификация контексти
│   │   └── useLocalStorage.js # localStorage custom hook
│   ├── data/
│   │   └── users.js          # Mock колдонуучулар (CRUD)
│   ├── utils/
│   │   ├── baggage.js        # Багаж логикасы
│   │   └── booking.js        # Брондоо логикасы + mock маалымат
│   ├── App.jsx               # Негизги маршруттоо
│   ├── main.jsx              # React root
│   └── index.css             # Tailwind + кастом стилдер
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## ⚙️ Технологиялар

| Технология | Версия | Максат |
|-----------|--------|--------|
| React | 18.x | UI библиотека |
| Vite | 5.x | Build tool |
| React Router | 6.x | Клиент маршруттоо |
| Tailwind CSS | 3.x | Стилдер |
| Flowbite React | 0.7 | UI компоненттер |
| localStorage | - | Маалымат сактоо |

---

## 🗃️ localStorage ачкычтары

| Ачкыч | Мазмуну |
|-------|---------|
| `tp_current_user` | Учурдагы колдонуучу |
| `tp_routes` | Маршруттар тизмеси |
| `tp_baggage_items` | Багаж буюмдары |
| `tp_bookings` | Брондоолор |
| `tp_ticket_class` | Авиа класс |
| `tp_baggage_type` | Багаж түрү |

---

## 🧳 Функциялар

- ✅ **Аутентификация** — Кирүү / Катталуу (mock users.js)
- ✅ **Маршрут пландаштыруу** — CRUD, транспорт, бюджет
- ✅ **Багаж калькулятору** — Салмак эсептөө, чек, айып акысы
- ✅ **Отел брондоо** — Чыпкалоо, жүндөр, түн баасы
- ✅ **Авиабилет** — Издөө, класс, жолоочу саны
- ✅ **Брондоолор** — Тизме, жокко чыгаруу, статустар
