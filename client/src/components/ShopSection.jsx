import ProductCard from './ProductCard';
import { allProducts } from '../data/products';
import { useNavigate } from 'react-router-dom';

export default function ShopSection() {
  const navigate = useNavigate();
  const featured = allProducts.filter(p => p.featured === true);

  return (
    <section className="bg-[#FBF6F0] px-4 py-20 text-zinc-900 dark:bg-black dark:text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.35em] text-amber-500">Editor’s Edit</p>
            <h2 className="text-4xl font-black md:text-5xl">Signature fragrances</h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">The most coveted scents from our collection, chosen for their luxurious depth and enduring sillage.</p>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="inline-flex items-center justify-center rounded-full border border-zinc-900 bg-transparent px-8 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
          >
            Explore all scents
          </button>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
