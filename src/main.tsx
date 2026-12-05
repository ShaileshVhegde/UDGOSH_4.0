import { InstrumentationProvider } from "@/instrumentation.tsx";
import { scheduleIdleRoutePrefetch } from "@/lib/prefetch";
import { MotionConfig } from "framer-motion";
import { lazy, StrictMode, Suspense, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import "./index.css";
import "./types/global.d.ts";
import Home from "./pages/Home.tsx";

const Toaster = lazy(() =>
  import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })),
);

const About = lazy(() => import("./pages/About.tsx"));
const Events = lazy(() => import("./pages/Events.tsx"));
const Schedule = lazy(() => import("./pages/Schedule.tsx"));
const Register = lazy(() => import("./pages/Register.tsx"));
const Gallery = lazy(() => import("./pages/Gallery.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const AuthPage = lazy(() => import("@/pages/Auth.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const ConvexClientShell = lazy(() => import("@/components/ConvexClientShell.tsx"));

function RouteSyncer() {
  const location = useLocation();
  useEffect(() => {
    window.parent.postMessage(
      { type: "iframe-route-change", path: location.pathname },
      "*",
    );
  }, [location.pathname]);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type === "navigate") {
        if (event.data.direction === "back") window.history.back();
        if (event.data.direction === "forward") window.history.forward();
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    scheduleIdleRoutePrefetch();
  }, []);

  return null;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*
      MotionConfig reducedMotion="never" ensures Framer Motion animations always run
      regardless of the OS-level "Reduce motion" accessibility setting.
      This matches Antigravity browser behaviour in normal Chrome/Firefox.
    */}
    <MotionConfig reducedMotion="never">
      <InstrumentationProvider>
        <BrowserRouter>
          <RouteSyncer />
          <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/events" element={<Events />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route
                path="/register"
                element={
                  <ConvexClientShell>
                    <Register />
                  </ConvexClientShell>
                }
              />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/auth"
                element={
                  <ConvexClientShell>
                    <AuthPage redirectAfterAuth="/" />
                  </ConvexClientShell>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
      </InstrumentationProvider>
    </MotionConfig>
  </StrictMode>,
);