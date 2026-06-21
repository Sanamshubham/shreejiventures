import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Products from '../pages/Products';
import Manufacturing from '../pages/Manufacturing';
import ExportWholesale from '../pages/ExportWholesale';
import Contact from '../pages/Contact';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/manufacturing" element={<Manufacturing />} />
      <Route path="/export-wholesale" element={<ExportWholesale />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default AppRoutes;
