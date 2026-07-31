import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Hub from "@/pages/Hub";
import Film from "@/pages/Film";
import Events from "@/pages/Events";
import Promo from "@/pages/Promo";
import Blog from "@/pages/Blog";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Hub />} />
        <Route path="/film" element={<Film />} />
        <Route path="/events" element={<Events />} />
        <Route path="/promo" element={<Promo />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
