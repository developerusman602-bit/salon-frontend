import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About'; // 👈 Added About

function App() {
  return (
    <SmoothScroll>
      <BrowserRouter>
        <Preloader />
        <CustomCursor />
        <ScrollToTop />
        <Navbar />
        <div className="relative min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} /> {/* 👈 Added Route */}
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </BrowserRouter>
    </SmoothScroll>
  );
}

export default App;