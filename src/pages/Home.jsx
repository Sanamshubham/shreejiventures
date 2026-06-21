import { motion } from 'framer-motion';
import { FaLeaf, FaSeedling, FaShippingFast, FaShieldAlt } from 'react-icons/fa';
import TrustBadges from '../components/TrustBadges';
import useSEO from '../hooks/useSEO';
import { testimonials } from '../data/testimonials';
import TestimonialCard from '../components/TestimonialCard';
import { products } from '../data/products';

function Home() {
  useSEO({
    title: 'Shree Ji Ventures | Home',
    description: 'Discover Shree Ji Ventures natural powders, including Moringa, Beetroot, and Amla. Organic quality, trusted manufacturing, and export-ready packaging.'
  });

  const highlightFeatures = [
    { icon: FaLeaf, title: 'Organic Sourcing', description: 'Ethical practices from farm to final powder.' },
    { icon: FaShieldAlt, title: 'Quality Assurance', description: 'Strict testing for purity and nutrient retention.' },
    { icon: FaSeedling, title: 'Nutrient-Rich', description: 'Naturally powerful powders for daily health.' },
    { icon: FaShippingFast, title: 'Global Export', description: 'Fast bulk supply for international partners.' }
  ];

  return (
    <div className="space-y-24 px-6 pb-16 pt-10 md:px-10">
      <section className="mx-auto max-w-7xl rounded-[3rem] bg-white px-6 py-16 shadow-soft dark:bg-slate-900 md:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex rounded-full bg-secondary/20 px-4 py-2 text-sm font-semibold text-primary">Natural Indian Powders</span>
            <h1 className="mt-8 text-4xl font-bold leading-tight text-slate-900 dark:text-white md:text-5xl">
              Shree Ji Ventures
              <span className="block text-primary">Nature's Power, Protecting Your Health</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-slate-600 dark:text-slate-300">
              Trusted manufacturer of organic Moringa, Beetroot, and Amla powders. We deliver premium wellness ingredients with tailored packaging and export-ready support.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="/products" className="btn-primary">Explore Products</a>
              <a href="/contact" className="btn-secondary">Request a Quote</a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_top,_rgba(129,199,132,0.18),_transparent_55%),_linear-gradient(135deg,_#ffffff,_#d7f6d1)] p-8 shadow-soft dark:bg-[radial-gradient(circle_at_top,_rgba(129,199,132,0.15),_transparent_55%),_linear-gradient(135deg,_#0f172a,_#152238)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(46,125,50,0.16),_transparent_35%)]" />
            <div className="relative space-y-6">
              <div className="rounded-[2rem] bg-[#E8F5E9] p-6 dark:bg-slate-800">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Premium Natural Powders</h2>
                <p className="mt-3 text-slate-600 dark:text-slate-300">Clean manufacturing, certified handling, and a commitment to freshness in every pouch.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {products.map((product) => (
                  <div key={product.id} className="rounded-[1.8rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{product.title}</p>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{product.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl">
        <TrustBadges />
      </section>

      <section className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="rounded-[2.5rem] bg-white p-10 shadow-soft dark:bg-slate-900"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-primary">Why choose us</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Trusted natural ingredients with proven quality.</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">From farm to finished powder, every stage is managed with care and transparency to preserve nutrition and taste.</p>
            <ul className="mt-8 space-y-5">
              {highlightFeatures.map((item) => (
                <li key={item.title} className="flex gap-4 rounded-3xl border border-slate-200 p-5 dark:border-slate-700">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-secondary text-xl text-slate-950">
                    <item.icon />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-10"
          >
            <div className="rounded-[2.5rem] bg-white p-10 shadow-soft dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-primary">Benefits</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Healthy advantages in every scoop.</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-[1.8rem] border border-slate-200 p-5 dark:border-slate-700">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">Immune Support</p>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">Natural powders packed with vitamins, minerals, and antioxidants.</p>
                </div>
                <div className="rounded-[1.8rem] border border-slate-200 p-5 dark:border-slate-700">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">Pure Nutrition</p>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">Clean ingredients crafted using hygienic, modern processing.</p>
                </div>
                <div className="rounded-[1.8rem] border border-slate-200 p-5 dark:border-slate-700">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">Bulk Ready</p>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">Optimized packaging for wholesale and export shipments.</p>
                </div>
                <div className="rounded-[1.8rem] border border-slate-200 p-5 dark:border-slate-700">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">Sustainable Choice</p>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">Eco-friendly cultivation and manufacturing values.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] bg-primary/10 p-10 dark:bg-primary/15">
              <p className="text-sm uppercase tracking-[0.24em] text-primary">Customer Stories</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">What our partners say</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {testimonials.slice(0, 2).map((testimonial) => (
                  <TestimonialCard key={testimonial.name} {...testimonial} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl rounded-[2.5rem] bg-white px-10 py-14 shadow-soft dark:bg-slate-900">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-primary">Ready for a healthy partnership</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Start your bulk inquiry with Shree Ji Ventures today.</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">Connect with our team to discuss custom packaging, export support, or private label solutions.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/contact" className="btn-primary">Contact us</a>
              <a href="/export-wholesale" className="btn-secondary">Export services</a>
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-cream p-10 dark:bg-slate-950">
            <div className="space-y-5">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Company</p>
                <p className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">Shree Ji Ventures</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Phone</p>
                <p className="mt-3 text-lg font-medium text-slate-900 dark:text-white">8960778911</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Location</p>
                <p className="mt-3 text-lg font-medium text-slate-900 dark:text-white">Azamgarh, Uttar Pradesh, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
