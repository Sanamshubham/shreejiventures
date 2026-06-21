import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white px-6 py-12 dark:border-slate-700/80 dark:bg-slate-950/95">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3 md:gap-12">
        <div className="space-y-4">
          <p className="text-2xl font-semibold text-primary">Shree Ji Ventures</p>
          <p className="max-w-md text-slate-600 dark:text-slate-300">
            India's trusted manufacturer of premium natural powders, committed to organic quality and modern export-ready production.
          </p>
          <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-primary" /> Azamgarh, Uttar Pradesh, India</p>
            <p className="flex items-center gap-2"><FaPhoneAlt className="text-primary" /> 8960778911</p>
            <p className="flex items-center gap-2"><FaEnvelope className="text-primary" /> info@shreejiventures.com</p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Quick Links</p>
          <div className="grid gap-3 text-slate-600 dark:text-slate-300">
            <Link to="/about" className="hover:text-primary">About Us</Link>
            <Link to="/products" className="hover:text-primary">Our Products</Link>
            <Link to="/manufacturing" className="hover:text-primary">Manufacturing</Link>
            <Link to="/export-wholesale" className="hover:text-primary">Export & Wholesale</Link>
            <Link to="/contact" className="hover:text-primary">Contact</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Our Reach</p>
          <div className="flex flex-wrap gap-3 text-slate-600 dark:text-slate-300">
            {['UAE', 'USA', 'UK', 'Canada', 'Australia'].map((country) => (
              <span key={country} className="rounded-2xl border border-slate-200 px-3 py-2 dark:border-slate-700">
                {country}
              </span>
            ))}
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <FaGlobe className="text-primary" /> Global quality, ethical sourcing.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-200/80 pt-6 text-center text-sm text-slate-500 dark:border-slate-700/80 dark:text-slate-400">
        © {new Date().getFullYear()} Shree Ji Ventures. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
