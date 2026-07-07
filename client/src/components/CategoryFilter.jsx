export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`whitespace-nowrap cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition ${
            active === cat
              ? 'bg-amber-200 text-zinc-950 shadow-lg'
              : 'bg-black/5 text-zinc-700 hover:bg-black/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
