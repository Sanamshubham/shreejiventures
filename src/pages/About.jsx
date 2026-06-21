import { motion } from 'framer-motion';
import { FaSeedling, FaHandSparkles, FaIndustry, FaLeaf } from 'react-icons/fa';
import useSEO from '../hooks/useSEO';

function About() {
  useSEO({
    title: 'Shree Ji Ventures | About Us',
    description: 'Learn about Shree Ji Ventures story, mission, manufacturing process and quality commitment to organic powder production.'
  });

  const details = [
    { icon: FaSeedling, title: 'Company Story', text: 'Founded to bring authentic Indian plant power to global wellness markets with integrity and sustainability.' },
    { icon: FaHandSparkles, title: 'Mission', text: 'To nourish consumers worldwide with clean, organic powders that support health, vitality, and natural living.' },
    { icon: FaIndustry, title: 'Vision', text: 'Become a leading exporter of natural food ingredients while empowering farming communities and preserving quality standards.' },
    { icon: FaLeaf, title: 'Commitment', text: 'We promise transparent sourcing, chemical-free handling, and continuous improvement in all manufacturing stages.' }
  ];

  return (
    <div className="space-y-20 px-6 pb-16 pt-12 md:px-10">
      <section className="mx-auto max-w-7xl rounded-[3rem] bg-white px-8 py-14 shadow-soft dark:bg-slate-900 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-sm uppercase tracking-[0.24em] text-primary">About Shree Ji Ventures</span>
          <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">We produce organic powders with care, science, and tradition.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            At Shree Ji Ventures, every batch is driven by our love for natural ingredients and our devotion to safe, premium manufacturing. Our portfolio includes Moringa, Beetroot, and Amla powders crafted for modern wellbeing.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-2 xl:gap-12">
        {details.map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-2xl text-slate-950">
              <item.icon />
            </div>
            <h2 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-white">{item.title}</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">{item.text}</p>
          </motion.div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl rounded-[3rem] bg-cream px-8 py-14 shadow-soft dark:bg-slate-950 md:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-primary">Quality & Process</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Organic production with rigorous quality checks.</h2>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              Our team combines traditional knowledge with modern equipment to deliver powders that are clean, nutrient-dense, and consistent in every shipment.
            </p>
          </div>
          <div className="space-y-5">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-secondary">Manufacturing Process</p>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Sourcing, washing, drying, grinding, and sealing using hygienic best practices.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-secondary">Quality Assurance</p>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Continuous sampling and testing ensure every batch meets our premium standard.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
