import { motion } from 'framer-motion';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <div className="min-h-screen bg-cream text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="overflow-x-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <Routes>
            <Route path="/*" element={<AppRoutes />} />
          </Routes>
        </motion.div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
