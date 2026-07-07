import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const styleLooks = [
  {
    id: 1,
    name: "Ava B.",
    handle: "@ava.scent",
    quote: "Velvet Iris feels like a warm embrace—refined, luminous, unforgettable.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600",
    productId: "1"
  },
  {
    id: 2,
    name: "Daniel T.",
    handle: "@daniel.noir",
    quote: "Oud Noir Intense is rich and quietly powerful. I receive compliments every time.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600",
    productId: "2"
  },
  {
    id: 3,
    name: "Sofia L.",
    handle: "@sofia.glow",
    quote: "Golden Solstice Amber is the perfect evening scent—soft, spicy and utterly elegant.",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=600",
    productId: "3"
  },
];

export default function StyleCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % styleLooks.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="bg-neutral-50 px-4 py-20 text-zinc-900 dark:bg-zinc-950 dark:text-white">
      <div
        className="mx-auto max-w-4xl text-center"
        onMouseEnter={()=>setIsPaused(true)}
        onMouseLeave={()=>setIsPaused(false)}
      >
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-amber-500">Testimonials</p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Scent Stories</h2>
          <p className="mb-12 text-zinc-600 dark:text-zinc-400">
            Discover how our fragrances become signature scents for every moment.
          </p>
        </div>

        <div className="relative h-96 overflow-hidden rounded-2xl">
          {styleLooks.map((t, idx) => (
            <div
              key={t.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === current? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="grid h-full md:grid-cols-2">
                <img
                  src={t.image}
                  alt={t.name}
                  className={`h-full w-full object-cover ${
                    t.productId? 'cursor-pointer hover:opacity-90' : ''
                  }`}
                  onClick={() => t.productId && navigate(`/product/${t.productId}`)}
                />
                <div className="flex flex-col justify-center bg-white p-6 text-left dark:bg-zinc-900 sm:p-8">
                  <div className="mb-5 text-lg italic leading-relaxed text-zinc-700 dark:text-zinc-200">
                    "{t.quote}"
                  </div>
                  <div className='mb-5'>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-[#9F2B68]">{t.handle}</p>
                  </div>
                  {t.productId && (
                    <button
                      className='w-fit text-sm font-semibold underline hover:text-[#9F2B68]'
                      onClick={() => navigate(`/product/${t.productId}`)}>
                      Shop this look →
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="flex gap-3">
            {styleLooks.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === current
                ? 'w-8 bg-black dark:bg-white'
                    : 'w-2 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600'
                }`}
                aria-label={`Go to look ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => window.open('https://instagram.com/essencepurity', '_blank')}
          className="cursor-pointer mt-12 rounded-full border border-zinc-300 px-8 py-3 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Share Your Scent →
        </button>
      </div>
    </section>
  );
}
