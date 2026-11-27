import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import Prueba from './pages/Prueba.jsx'
import Empresa from './pages/Empresa.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div id="top" className="flex min-h-screen flex-col bg-bg font-sans text-ink">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/prueba" element={<Prueba />} />
            <Route path="/empresa" element={<Empresa />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
