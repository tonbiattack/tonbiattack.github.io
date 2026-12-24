import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import { getContent, type Lang } from "./content";

function detectLang(): Lang {
  if (typeof window === "undefined") return "ja";
  return window.location.pathname.startsWith("/en/") ? "en" : "ja";
}

export default function App({ lang = detectLang() }: { lang?: Lang }) {
  const c = getContent(lang);
  return (
    <ErrorBoundary
      labels={{
        title: c.errorTitle,
        body: c.errorBody,
        reload: c.errorReload,
      }}
    >
      <Home lang={lang} />
    </ErrorBoundary>
  );
}
