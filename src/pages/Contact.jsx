import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import useSEO from '../hooks/useSEO';
import ContactForm from '../components/ContactForm';
import FAQItem from '../components/FAQItem';
import { faqs } from '../data/faqs';

function Contact() {
  useSEO({
    title: 'Shree Ji Ventures | Contact',
    description: 'Contact Shree Ji Ventures in Azamgarh, Uttar Pradesh for wholesale inquiries, export orders, and product information.'
  });

  return (
    <div className="space-y-20 px-6 pb-16 pt-12 md:px-10">
      <section className="mx-auto max-w-7xl rounded-[3rem] bg-white px-8 py-14 shadow-soft dark:bg-slate-900 md:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm uppercase tracking-[0.24em] text-primary">Contact Shree Ji Ventures</span>
            <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">Get in touch for inquiries, orders, and export partnerships.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Whether you need product specifications, pricing, or private label support, our team is ready to help.</p>
            <div className="mt-10 space-y-5 text-slate-600 dark:text-slate-300">
              <p className="flex items-center gap-3 text-base"><FaPhoneAlt className="text-primary" /> 8960778911</p>
              <p className="flex items-center gap-3 text-base"><FaEnvelope className="text-primary" /> info@shreejiventures.com</p>
              <p className="flex items-center gap-3 text-base"><FaMapMarkerAlt className="text-primary" /> Azamgarh, Uttar Pradesh, India</p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="rounded-[2.5rem] bg-cream p-10 shadow-soft dark:bg-slate-950"
          >
            <div className="h-72 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(129,199,132,0.2),_transparent_45%),_linear-gradient(180deg,_#ffffff,_#d7f3e7)] p-6 text-slate-900 dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_45%),_linear-gradient(180deg,_#0f172a,_#112240)] dark:text-slate-100">
              <p className="text-sm uppercase tracking-[0.24em] text-primary">Google Map</p>
              <p className="mt-5 text-xl font-semibold">Shree Ji Ventures</p>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Azamgarh, Uttar Pradesh, India</p>
              <div className="mt-10 h-40 rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
        <ContactForm />
        <div className="space-y-8 rounded-[2.5rem] bg-white p-8 shadow-soft dark:bg-slate-900">
          <p className="text-sm uppercase tracking-[0.24em] text-primary">FAQs</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Quick answers to common questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
