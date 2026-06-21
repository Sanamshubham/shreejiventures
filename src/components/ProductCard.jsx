import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

function ProductCard({ image, title, description, benefits, sizes, accentClass }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 120, duration: 0.4 }}
      className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:border-primary dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="mb-5 flex h-32 items-center justify-center rounded-3xl bg-cream text-slate-900 dark:bg-slate-800">
        <img src={image} alt={`${title} image`} className="h-24 w-auto" />
      </div>
      <h3 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-3 text-slate-700 dark:text-slate-300">{description}</p>
      <div className="mt-5 space-y-3">
        {benefits.map((item) => (
          <p key={item} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
            <span className={`mt-1 inline-flex h-2.5 w-2.5 rounded-full ${accentClass} shrink-0`} />
            {item}
          </p>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-cream p-4 dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.16em] text-slate-600 dark:text-slate-400">Packaging sizes</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((size) => (
            <span key={size} className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200">
              {size}
            </span>
          ))}
        </div>
      </div>
      <a
        href="/contact"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-[#256a2b]"
      >
        Inquire now <FiArrowRight />
      </a>
    </motion.article>
  );
}

export default ProductCard;
