import type { MedicalPlace, PlaceCategory } from "@/types";

export const CATEGORY_META: Record<
  PlaceCategory,
  { label: string; color: string; emoji: string }
> = {
  hospital: { label: "Больницы", color: "#ef4444", emoji: "🏥" },
  surgery: { label: "Хирургия", color: "#8b5cf6", emoji: "⚕️" },
  dentistry: { label: "Стоматологии", color: "#06b6d4", emoji: "🦷" },
  pharmacy: { label: "Аптеки", color: "#10b981", emoji: "💊" },
  trauma: { label: "Травмпункты", color: "#f59e0b", emoji: "🩹" },
  clinic: { label: "Поликлиники", color: "#3b82f6", emoji: "🩺" },
};

export const PLACES: MedicalPlace[] = [
  { id: "1", name: "Национальный госпиталь МЗ КР", category: "hospital", address: "ул. Тоголок Молдо 1, Бишкек", phone: "+996 312 625 679", lat: 42.8746, lng: 74.5698, city: "Бишкек", openNow: true, hours: "Круглосуточно" },
  { id: "2", name: "Городская клиническая больница №1", category: "hospital", address: "ул. Фучика 15, Бишкек", phone: "+996 312 545 412", lat: 42.8521, lng: 74.5912, city: "Бишкек", openNow: true, hours: "Круглосуточно" },
  { id: "3", name: "Бишкекский научно-исследовательский центр травматологии", category: "trauma", address: "ул. Байтик Баатыра 1, Бишкек", phone: "+996 312 545 075", lat: 42.8412, lng: 74.6201, city: "Бишкек", openNow: true, hours: "Круглосуточно" },
  { id: "4", name: "Республиканский научный центр хирургии", category: "surgery", address: "ул. 3-я Линия 25, Бишкек", phone: "+996 312 661 094", lat: 42.8689, lng: 74.5563, city: "Бишкек", openNow: true, hours: "08:00 — 20:00" },
  { id: "5", name: "Неман — стоматологическая клиника", category: "dentistry", address: "пр. Чуй 219, Бишкек", phone: "+996 555 901 222", lat: 42.8762, lng: 74.6042, city: "Бишкек", openNow: true, hours: "09:00 — 21:00" },
  { id: "6", name: "Денталюкс", category: "dentistry", address: "ул. Манаса 40, Бишкек", phone: "+996 312 906 060", lat: 42.8702, lng: 74.5891, city: "Бишкек", openNow: false, hours: "09:00 — 19:00" },
  { id: "7", name: "Аптека Неман 24/7", category: "pharmacy", address: "пр. Чуй 150, Бишкек", phone: "+996 312 314 314", lat: 42.8755, lng: 74.5912, city: "Бишкек", openNow: true, hours: "Круглосуточно" },
  { id: "8", name: "Аптека Vefa", category: "pharmacy", address: "ТЦ Vefa Center, Бишкек", phone: "+996 312 970 200", lat: 42.8612, lng: 74.6033, city: "Бишкек", openNow: true, hours: "10:00 — 22:00" },
  { id: "9", name: "Поликлиника №6", category: "clinic", address: "ул. Ахунбаева 92, Бишкек", phone: "+996 312 542 011", lat: 42.8341, lng: 74.6112, city: "Бишкек", openNow: true, hours: "08:00 — 18:00" },
  { id: "10", name: "Поликлиника №1", category: "clinic", address: "ул. Киевская 110, Бишкек", phone: "+996 312 661 213", lat: 42.8765, lng: 74.5821, city: "Бишкек", openNow: true, hours: "08:00 — 18:00" },
  { id: "11", name: "Медицинский центр Бикард", category: "hospital", address: "ул. Юнусалиева 197, Бишкек", phone: "+996 312 510 110", lat: 42.8431, lng: 74.5982, city: "Бишкек", openNow: true, hours: "Круглосуточно" },
  { id: "12", name: "Ошская областная больница", category: "hospital", address: "ул. Курманжан Датки 326, Ош", phone: "+996 3222 55 600", lat: 40.5283, lng: 72.7985, city: "Ош", openNow: true, hours: "Круглосуточно" },
  { id: "13", name: "Травмпункт ГКБ №1", category: "trauma", address: "ул. Фучика 15, Бишкек", phone: "+996 312 545 412", lat: 42.8525, lng: 74.5915, city: "Бишкек", openNow: true, hours: "Круглосуточно" },
  { id: "14", name: "Аптека Народная", category: "pharmacy", address: "ул. Московская 172, Бишкек", phone: "+996 312 900 555", lat: 42.8721, lng: 74.5755, city: "Бишкек", openNow: true, hours: "08:00 — 23:00" },
  { id: "15", name: "Стоматология Family Dent", category: "dentistry", address: "ул. Боконбаева 99, Бишкек", phone: "+996 770 123 456", lat: 42.8689, lng: 74.5961, city: "Бишкек", openNow: true, hours: "09:00 — 20:00" },
  { id: "16", name: "Каракольская областная больница", category: "hospital", address: "ул. Гагарина 130, Каракол", phone: "+996 3922 51 234", lat: 42.4901, lng: 78.3934, city: "Каракол", openNow: true, hours: "Круглосуточно" },
];
