import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { I18nProvider } from "@/i18n";
import { AuthProvider } from "@/hooks/use-auth.jsx";
import { Header } from "@/components/layout/Header";
import { MobileEmergencyFab } from "@/components/layout/MobileEmergencyFab";
import { SplashIntro } from "@/components/intro/SplashIntro";
import { ClientOnly } from "@/components/ClientOnly";
import { Toaster } from "@/components/ui/sonner";
import Home from "@/pages/Home";
import FirstAid from "@/pages/FirstAid";
import Contacts from "@/pages/Contacts";
import AirQuality from "@/pages/AirQuality";
import Admin from "@/pages/Admin";

function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Страница не найдена</h2>
        <p className="mt-2 text-sm text-muted-foreground">Запрошенной страницы не существует.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-emergency px-5 py-2.5 text-sm font-semibold text-emergency-foreground shadow-emergency"
          >
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <I18nProvider>
        <AuthProvider>
        <div className="min-h-screen bg-background gradient-hero">
          <ClientOnly>
            <SplashIntro />
          </ClientOnly>
          <Header />
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/first-aid" element={<FirstAid />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/air-quality" element={<AirQuality />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <MobileEmergencyFab />
          <Toaster />
        </div>
        </AuthProvider>
      </I18nProvider>
    </BrowserRouter>
  );
}
