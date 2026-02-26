// ==========================================
// MOCK USERS - Саякат Пландаштыргыч
// Бул файлда колдонуучулардын маалыматтары
// ==========================================

export const users = [
  {
    id: 1,
    name: "Айбек Токтосунов",
    email: "aibek@mail.com",
    password: "aibek123",
    avatar: "AT",
    role: "admin",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Гүлнара Асанова",
    email: "gulnara@mail.com",
    password: "gulnara123",
    avatar: "GA",
    role: "user",
    createdAt: "2024-02-20",
  },
  {
    id: 3,
    name: "Бакыт Жумабеков",
    email: "bakyt@mail.com",
    password: "bakyt123",
    avatar: "BJ",
    role: "user",
    createdAt: "2024-03-10",
  },
  {
    id: 4,
    name: "Назира Кожобекова",
    email: "nazira@mail.com",
    password: "nazira123",
    avatar: "NK",
    role: "user",
    createdAt: "2024-04-05",
  },
];

// Колдонуучуну email жана паролу менен табуу
export function findUser(email, password) {
  return users.find(
    (u) => u.email === email && u.password === password
  ) || null;
}

// Email уникалдуулугун текшерүү
export function emailExists(email) {
  return users.some((u) => u.email === email);
}

// Жаңы колдонуучу кошуу (mock - массивге гана)
export function registerUser(name, email, password) {
  if (emailExists(email)) return null;
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    avatar: name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase(),
    role: "user",
    createdAt: new Date().toISOString().split("T")[0],
  };
  users.push(newUser);
  return newUser;
}
