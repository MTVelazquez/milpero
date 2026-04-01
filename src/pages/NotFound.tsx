import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { getTheme } from "@/lib/theme";

const NotFound = () => {
  const t = getTheme(useAppStore((s) => s.theme));
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center" style={{ background: t.bg }}>
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold" style={{ color: t.text }}>404</h1>
        <p className="mb-4 text-xl" style={{ color: t.textSecondary }}>Oops! Page not found</p>
        <a href="/" className="underline" style={{ color: '#1CB0F6' }}>
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
