import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

function TestimonialCard({ quote, name, designation }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition duration-300 dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="text-primary">
        <FaQuoteLeft size={20} />
      </div>
      <p className="mt-4 text-slate-700 dark:text-slate-300">{quote}</p>
      <div className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
        <p className="font-semibold text-slate-900 dark:text-slate-100">{name}</p>
        <p>{designation}</p>
      </div>
    </motion.div>
  );
}

export default TestimonialCard;
