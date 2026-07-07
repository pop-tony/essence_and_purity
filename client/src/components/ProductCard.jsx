import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);

  const { id, name, price, images, condition = 'New', category } = product;

  return (
    <div className="group relative">
      <div
        onClick={() => navigate(`/product/${id}`)}
        className="aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[2rem] bg-zinc-100 shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(0,0,0,0.16)] dark:bg-zinc-900 sm:aspect-[3/4]"
      >
        <img
          src={images[0]}
          alt={name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        {condition !== 'New' && (
          <div className="absolute left-3 top-3 rounded-full bg-amber-500/95 px-3 py-1 text-xs font-bold text-zinc-950 backdrop-blur-md">
            {condition}
          </div>
        )}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsLiked(!isLiked);
        }}
        className="absolute right-3 top-3 rounded-full bg-white/90 p-2 opacity-0 backdrop-blur-md transition group-hover:opacity-100 dark:bg-black/90"
        aria-label="Add to wishlist"
      >
        <Heart className={`h-4 w-4 ${isLiked ? 'fill-[#9F2B68] text-[#9F2B68]' : 'text-zinc-700 dark:text-zinc-300'}`} />
      </button>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">{category}</p>
        <h3
          onClick={() => navigate(`/product/${id}`)}
          className="mt-1 cursor-pointer text-sm font-semibold text-zinc-950 transition-colors hover:text-amber-500 dark:text-white"
        >
          {name}
        </h3>
        <p className="mt-1 text-lg font-bold">₵{price}</p>
      </div>
    </div>
  );
}
