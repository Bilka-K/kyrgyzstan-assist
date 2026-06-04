import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { MobileEmergencyFab } from "@/components/layout/MobileEmergencyFab";
import { SplashIntro } from "@/components/intro/SplashIntro";
import { ClientOnly } from "@/components/ClientOnly";
import { I18nProvider } from "@/i18n";
import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Страница не найдена</h2>
        <p className="mt-2 text-sm text-muted-foreground">Запрошенной страницы не существует.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-emergency px-5 py-2.5 text-sm font-semibold text-emergency-foreground shadow-emergency">
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Что-то пошло не так</h1>
        <p className="mt-2 text-sm text-muted-foreground">Попробуйте обновить страницу.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Tez Jardam — Скорая помощь Кыргызстана" },
      { name: "description", content: "Экстренный вызов скорой помощи, карта больниц и аптек Кыргызстана, первая помощь." },
      { name: "theme-color", content: "#dc2626" },
      { property: "og:title", content: "Tez Jardam — Скорая помощь" },
      { property: "og:description", content: "Вызов 103, карта медучреждений Кыргызстана, первая помощь." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <div className="min-h-screen bg-background gradient-hero">
          <ClientOnly><SplashIntro /></ClientOnly>
          <Header />
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
            <Outlet />
          </main>
          <MobileEmergencyFab />
          <Toaster />
        </div>
      </I18nProvider>
    </QueryClientProvider>
  );
}
