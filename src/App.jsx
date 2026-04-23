// App.jsx — router principal de la constructora
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import Navbar from "./components/layout/Navbar"
import { Footer, WhatsAppButton } from "./components/layout/FooterAndWhatsApp"
import Home from "./pages/Home"
import { ProyectosPage, ServiciosPage, NosotrosPage, ContactoPage } from "./pages/Pages"

const App = () => {
  const location = useLocation()
  return (
    <div className="min-h-screen" style={{ background: "#e8e4df" }}>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"           element={<Home />} />
          <Route path="/proyectos"  element={<ProyectosPage />} />
          <Route path="/servicios"  element={<ServiciosPage />} />
          <Route path="/nosotros"   element={<NosotrosPage />} />
          <Route path="/contacto"   element={<ContactoPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
export default App
