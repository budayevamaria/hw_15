import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { routes } from "../utils/routes";
import { useTheme } from "../providers/ThemeProvider";

export default function AppRouter() {
  const { isLight } = useTheme();

  useEffect(() => {
    document.body.style.background = isLight ? "#ffffff" : "#141414";
  }, [isLight]);

  return (
    <main className={`main ${isLight && "light"}`}>
      <Routes>
        {routes.map(route => (
          <Route path={route.path} element={<route.element />} />
        ))}
      </Routes>
    </main>
  );
}
