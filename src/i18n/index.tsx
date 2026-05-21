import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ru" | "ky" | "en";
const KEY = "tj-lang";

const dict = {
  ru: {
    "nav.map": "Карта",
    "nav.firstAid": "Первая помощь",
    "nav.contacts": "Контакты",
    "nav.air": "Воздух",
    "nav.admin": "Админ",
    "hero.eyebrow": "Скорая помощь · 103",
    "hero.title": "Помощь рядом, когда она нужна больше всего.",
    "hero.subtitle": "Вызов оператора 103, карта ближайших больниц, аптек и травмпунктов по всему Кыргызстану. Без регистрации.",
    "hero.f1.title": "Мгновенный вызов",
    "hero.f1.text": "Без регистрации",
    "hero.f2.title": "Координаты",
    "hero.f2.text": "Передаются оператору",
    "hero.f3.title": "Официально",
    "hero.f3.text": "Контакты служб КР",
    "btn.callEmergency": "Экстренный вызов",
    "btn.ambulance": "Скорая помощь",
    "map.title": "Карта медучреждений",
    "map.subtitle": "Больницы, аптеки, травмпункты и стоматологии рядом с вами.",
    "map.search": "Поиск больниц, аптек, адресов…",
    "map.iAmHere": "Я тут",
    "map.nearest": "Ближайшая",
    "map.found": "мест найдено",
    "place.open": "Открыто",
    "place.closed": "Закрыто",
    "place.call": "Звонить",
    "place.route": "Маршрут",
    "modal.call": "Позвонить",
    "modal.title": "Скорая помощь Кыргызстана",
    "modal.location": "Ваше местоположение",
    "modal.detecting": "Определяем координаты…",
    "modal.copy": "Скопировать координаты",
    "modal.copied": "Скопировано",
    "modal.tip": "Передайте оператору ваше местоположение, опишите состояние пострадавшего и оставайтесь на линии.",
    "modal.close": "Закрыть",
    "admin.title": "Админка — Места",
    "admin.login": "Вход для авторов",
    "admin.email": "Email",
    "admin.password": "Пароль",
    "admin.signIn": "Войти",
    "admin.signUp": "Зарегистрироваться",
    "admin.signOut": "Выйти",
    "admin.add": "Добавить место",
    "admin.edit": "Редактировать",
    "admin.delete": "Удалить",
    "admin.save": "Сохранить",
    "admin.cancel": "Отмена",
    "admin.notAdmin": "Этот аккаунт не имеет прав администратора.",
    "cat.hospital": "Больницы",
    "cat.surgery": "Хирургия",
    "cat.dentistry": "Стоматологии",
    "cat.pharmacy": "Аптеки",
    "cat.trauma": "Травмпункты",
    "cat.clinic": "Поликлиники",
  },
  ky: {
    "nav.map": "Карта",
    "nav.firstAid": "Биринчи жардам",
    "nav.contacts": "Байланыш",
    "nav.air": "Аба",
    "nav.admin": "Админ",
    "hero.eyebrow": "Тез жардам · 103",
    "hero.title": "Жардам ар дайым жакын жерде.",
    "hero.subtitle": "103 операторун чакыруу, Кыргызстандын бардык жериндеги жакынкы ооруканалар, дарыканалар жана травмпункттардын картасы. Каттоосуз.",
    "hero.f1.title": "Заматта чакыруу",
    "hero.f1.text": "Каттоосуз",
    "hero.f2.title": "Координаталар",
    "hero.f2.text": "Операторго өткөрүлөт",
    "hero.f3.title": "Расмий",
    "hero.f3.text": "КР кызматтары",
    "btn.callEmergency": "Тез чакыруу",
    "btn.ambulance": "Тез жардам",
    "map.title": "Медициналык мекемелер",
    "map.subtitle": "Жакын жердеги ооруканалар, дарыканалар, травмпункттар жана стоматологиялар.",
    "map.search": "Оорукана, дарыкана, дарек издөө…",
    "map.iAmHere": "Мен бул жердемин",
    "map.nearest": "Жакынкы",
    "map.found": "жай табылды",
    "place.open": "Ачык",
    "place.closed": "Жабык",
    "place.call": "Чалуу",
    "place.route": "Жол",
    "modal.call": "Чалуу",
    "modal.title": "Кыргызстандын тез жардамы",
    "modal.location": "Сиздин жайгашкан жериңиз",
    "modal.detecting": "Координаталар аныкталууда…",
    "modal.copy": "Координаталарды көчүрүү",
    "modal.copied": "Көчүрүлдү",
    "modal.tip": "Операторго жайгашкан жериңизди билдириңиз, жабырлануучунун абалын айтып, телефондо туруңуз.",
    "modal.close": "Жабуу",
    "admin.title": "Админ — Жайлар",
    "admin.login": "Авторлор үчүн кирүү",
    "admin.email": "Email",
    "admin.password": "Сырсөз",
    "admin.signIn": "Кирүү",
    "admin.signUp": "Катталуу",
    "admin.signOut": "Чыгуу",
    "admin.add": "Жай кошуу",
    "admin.edit": "Өзгөртүү",
    "admin.delete": "Өчүрүү",
    "admin.save": "Сактоо",
    "admin.cancel": "Жокко чыгаруу",
    "admin.notAdmin": "Бул аккаунттун админ укуктары жок.",
    "cat.hospital": "Ооруканалар",
    "cat.surgery": "Хирургия",
    "cat.dentistry": "Стоматология",
    "cat.pharmacy": "Дарыканалар",
    "cat.trauma": "Травмпункт",
    "cat.clinic": "Поликлиника",
  },
  en: {
    "nav.map": "Map",
    "nav.firstAid": "First Aid",
    "nav.contacts": "Contacts",
    "nav.air": "Air",
    "nav.admin": "Admin",
    "hero.eyebrow": "Emergency · 103",
    "hero.title": "Help is near when you need it most.",
    "hero.subtitle": "Call the 103 operator, find nearby hospitals, pharmacies and trauma centers across Kyrgyzstan. No sign-up needed.",
    "hero.f1.title": "Instant call",
    "hero.f1.text": "No registration",
    "hero.f2.title": "Coordinates",
    "hero.f2.text": "Sent to operator",
    "hero.f3.title": "Official",
    "hero.f3.text": "KR service contacts",
    "btn.callEmergency": "Emergency call",
    "btn.ambulance": "Ambulance",
    "map.title": "Medical facilities",
    "map.subtitle": "Hospitals, pharmacies, trauma centers and dental clinics near you.",
    "map.search": "Search hospitals, pharmacies, addresses…",
    "map.iAmHere": "I'm here",
    "map.nearest": "Nearest",
    "map.found": "places found",
    "place.open": "Open",
    "place.closed": "Closed",
    "place.call": "Call",
    "place.route": "Route",
    "modal.call": "Call",
    "modal.title": "Kyrgyzstan Ambulance",
    "modal.location": "Your location",
    "modal.detecting": "Detecting coordinates…",
    "modal.copy": "Copy coordinates",
    "modal.copied": "Copied",
    "modal.tip": "Share your location with the operator, describe the patient's condition and stay on the line.",
    "modal.close": "Close",
    "admin.title": "Admin — Places",
    "admin.login": "Authors sign in",
    "admin.email": "Email",
    "admin.password": "Password",
    "admin.signIn": "Sign in",
    "admin.signUp": "Sign up",
    "admin.signOut": "Sign out",
    "admin.add": "Add place",
    "admin.edit": "Edit",
    "admin.delete": "Delete",
    "admin.save": "Save",
    "admin.cancel": "Cancel",
    "admin.notAdmin": "This account has no admin rights.",
    "cat.hospital": "Hospitals",
    "cat.surgery": "Surgery",
    "cat.dentistry": "Dentistry",
    "cat.pharmacy": "Pharmacies",
    "cat.trauma": "Trauma centers",
    "cat.clinic": "Clinics",
  },
} as const;

export type TKey = keyof typeof dict["ru"];

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string }
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY) as Lang | null;
      if (stored && ["ru","ky","en"].includes(stored)) setLangState(stored);
    } catch { /* noop */ }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch { /* noop */ }
    if (typeof document !== "undefined") document.documentElement.lang = l;
  };

  const t = (k: TKey) => dict[lang][k] ?? dict.ru[k] ?? k;

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}