import { motion } from 'framer-motion';
import useSEO from '../hooks/useSEO';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import moringa from '../assets/moringa.svg';
import beetroot from '../assets/beetroot.svg';
import amla from '../assets/amla.svg';

const images = {
  moringa,
  beetroot,
  amla
};

function Products() {
  useSEO({
    title: 'Shree Ji Ventures | Products',
    description: 'Explore Shree Ji Ventures product range, featuring Moringa, Beetroot, and Amla powders with nutritional benefits and flexible packaging.'
  });

  return (
    <div className="space-y-20 px-6 pb-16 pt-12 md:px-10">
      <section className="mx-auto max-w-7xl rounded-[3rem] bg-white px-8 py-14 shadow-soft dark:bg-slate-900 md:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm uppercase tracking-[0.24em] text-primary">Our product range</span>
            <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white md:text-5xl">Natural powders crafted for health and performance.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
              We specialize in organic Moringa, Beetroot, and Amla powders, designed for consumers, wholesalers, and global customers.
            </p>
          </div>
          <div className="rounded-[2.5rem] bg-cream p-8 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.24em] text-secondary">Why choose our powders?</p>
            <ul className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
              <li>Consistent processing with hygiene and nutrient retention.</li>
              <li>Flexible packaging for retail and bulk supply.</li>
              <li>Export-ready batches for international distribution.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            image={images[product.id]}
          />
        ))}
      </section>
    </div>
  );
}

export default Products;
