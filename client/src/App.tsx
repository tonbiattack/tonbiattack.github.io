import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import { getContent, type Lang } from "./content";

function detectLang(): Lang {
  if (typeof window === "undefined") return "ja";
  const path = window.location.pathname;
  if (path.startsWith("/en/")) return "en";
  if (path.startsWith("/zh/")) return "zh";
  return "ja";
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
