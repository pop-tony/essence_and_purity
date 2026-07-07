import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-zinc-950 text-white">
      <img
        src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1600"
        alt="Essence & Purity perfume collection"
        className="h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/70" />

      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div className="max-w-3xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-amber-200">Essence & Purity</p>
          <h1 className="mb-6 text-5xl font-black tracking-tight sm:text-6xl">Rare fragrances for a lasting impression</h1>
          <p className="mx-auto mb-10 max-w-2xl text-sm text-zinc-200 sm:text-base">
            Discover a premium perfume edit that balances warmth, texture, and modern sophistication in every bottle.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={() => navigate('/shop')}
              className="rounded-full bg-amber-200 px-8 py-4 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              Shop Fragrances
            </button>
            <button
              onClick={() => navigate('/shop?category=Floral')}
              className="rounded-full border border-white/80 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Discover New Scents
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
