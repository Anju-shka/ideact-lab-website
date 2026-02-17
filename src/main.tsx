import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { I18nProvider } from "./i18n/useI18n";
import About from "./pages/About";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import "./styles/globals.css";
import "./styles/tokens.css";

const DESIGN_WIDTH = 1440;

function Layout() {
  const outerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const wrapper = wrapperRef.current;
    if (!outer || !wrapper) return;

    const setScale = () => {
      const vw = document.documentElement.clientWidth;
      const scale = vw / DESIGN_WIDTH;
      wrapper.style.transformOrigin = "top center";
      wrapper.style.transform = `translateX(-50%) scale(${scale})`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const h = wrapper.offsetHeight;
          const scaledH = Math.ceil(h * scale);
          outer.style.height = `${scaledH}px`;
        });
      });
    };

    setScale();
    const ro = new ResizeObserver(() => setScale());
    ro.observe(document.documentElement);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="app-scale-outer" ref={outerRef}>
      <Header />
      <div className="app-scale-wrapper" ref={wrapperRef}>
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "rreth-nesh", element: <About /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <I18nProvider>
    <RouterProvider router={router} />
  </I18nProvider>,
);
