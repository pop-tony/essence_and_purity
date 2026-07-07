import { useNavigate } from 'react-router-dom';

const collections = [
  {
    title: "Floral Reverie",
    desc: "Soft petals, luminous florals, lasting grace.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800",
    link: "/shop?category=Floral"
  },
  {
    title: "Woody Nights",
    desc: "Smoky depth and warm, tactile woods.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800",
    link: "/shop?category=Woody"
  },
  {
    title: "Oriental Couture",
    desc: "Spiced warmth with an elegant finish.",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800",
    link: "/shop?category=Oriental"
  },
];

export default function Lookbook() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-amber-500">Essence & Purity</p>
          <h1 className="mb-4 text-5xl font-black md:text-6xl">Scent Stories</h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">Explore signature perfume compositions and mood-setting blends.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((col, idx) => (
            <div
              key={idx}
              onClick={() => navigate(col.link)}
              className="group cursor-pointer overflow-hidden"
            >
              <div className="aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <img
                  src={col.image}
                  alt={col.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="pt-6">
                <h3 className="mb-2 text-2xl font-black">{col.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{col.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
