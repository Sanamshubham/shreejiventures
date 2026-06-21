import { motion } from 'framer-motion';
import useSEO from '../hooks/useSEO';
import { processSteps } from '../data/processSteps';

function Manufacturing() {
  useSEO({
    title: 'Shree Ji Ventures | Manufacturing Process',
    description: 'Discover the manufacturing process of Shree Ji Ventures, from sourcing and washing to grinding, testing, packaging, and distribution.'
  });

  return (
    <div className="space-y-20 px-6 pb-16 pt-12 md:px-10">
      <section className="mx-auto max-w-7xl rounded-[3rem] bg-white px-8 py-14 shadow-soft dark:bg-slate-900 md:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm uppercase tracking-[0.24em] text-primary">Manufacturing process</span>
            <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">Every powder is made with hygiene, precision, and care.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Our process ensures that each batch retains its nutritional strength with consistent quality controls from start to finish.
            </p>
          </div>
          <div className="rounded-[2.5rem] bg-cream p-8 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.24em] text-secondary">From farm to export</p>
            <p className="mt-4 text-slate-600 dark:text-slate-300">Step-by-step production includes sourcing, cleaning, drying, grinding, testing, packing, and distribution.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl">
        <div className="relative">
          <div className="absolute left-1/2 top-10 hidden h-[calc(100%-4rem)] w-1 -translate-x-1/2 rounded-full bg-primary/20 lg:block" />
          <div className="space-y-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900 lg:max-w-3xl lg:mx-auto"
              >
                <div className="absolute left-1/2 top-5 -ml-8 hidden h-16 w-16 items-center justify-center rounded-full bg-primary text-white lg:flex">
                  <span className="text-xl font-semibold">{index + 1}</span>
                </div>
                <div className="lg:pl-20">
                  <p className="text-sm uppercase tracking-[0.24em] text-secondary">Step {index + 1}</p>
                  <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">{step.title}</h2>
                  <p className="mt-4 text-slate-600 dark:text-slate-300">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Manufacturing;
