import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Lazy loading or direct imports for pages
import Home from './pages/Home';
import About from './pages/About';
import MarketPrices from './pages/MarketPrices';
import FarmingGuidance from './pages/FarmingGuidance';
import Diseases from './pages/Diseases';
import FertilizerGuidance from './pages/FertilizerGuidance';
import Contact from './pages/Contact';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="market-prices" element={<MarketPrices />} />
        <Route path="guidance" element={<FarmingGuidance />} />
        <Route path="diseases" element={<Diseases />} />
        <Route path="fertilizer" element={<FertilizerGuidance />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
