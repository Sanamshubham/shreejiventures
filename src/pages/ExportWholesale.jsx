import { motion } from 'framer-motion';
import useSEO from '../hooks/useSEO';

function ExportWholesale() {
  useSEO({
    title: 'Shree Ji Ventures | Export & Wholesale',
    description: 'Explore Shree Ji Ventures bulk supply, private labeling, and export capabilities across UAE, USA, UK, Canada, and Australia.'
  });

  const countries = ['UAE', 'USA', 'UK', 'Canada', 'Australia'];

  return (
    <div className="space-y-20 px-6 pb-16 pt-12 md:px-10">
      <section className="mx-auto max-w-7xl rounded-[3rem] bg-white px-8 py-14 shadow-soft dark:bg-slate-900 md:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm uppercase tracking-[0.24em] text-primary">Export & wholesale</span>
            <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">Export-ready powders for international and bulk customers.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Shree Ji Ventures delivers volume-friendly solutions with private label services and dependable supply chains for global distribution.
            </p>
          </div>
          <div className="rounded-[2.5rem] bg-cream p-8 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.24em] text-secondary">Bulk supply</p>
            <p className="mt-4 text-slate-600 dark:text-slate-300">Scalable packing sizes and stable inventory for retailers, exporters, and wellness brands.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900"
        >
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Private Labeling</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">Custom branding and packaging design options for your product line.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900"
        >
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Export Capabilities</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">Hygienic handling, compliance-ready documentation, and fast logistics support.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900"
        >
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Quality Compliance</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">Every export order passes detailed quality reviews before shipment.</p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl rounded-[2.5rem] bg-white px-10 py-14 shadow-soft dark:bg-slate-900">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <div key={country} className="rounded-[2rem] border border-slate-200 p-6 text-center transition hover:border-primary dark:border-slate-700">
              <p className="text-2xl font-semibold text-slate-900 dark:text-white">{country}</p>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Trusted partner region</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ExportWholesale;
