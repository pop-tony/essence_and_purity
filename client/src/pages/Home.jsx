import React from 'react'
import HeroSection from '../components/HeroSection'
import ShopSection from '../components/ShopSection'
import StyleCarousel from '../components/StyleCarousel'

const Home = () => {
  return (
    <>
      <HeroSection />

      <section id="about" className="bg-[#FBF6F0] px-4 py-20 text-zinc-900 dark:bg-black dark:text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight">Why choose Essence & Purity</h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            We craft premium fragrances designed to linger with warmth and sophistication. Every scent is curated to feel intimate, polished, and unforgettable.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:bg-zinc-950/90">
              <div className="mb-3 text-4xl font-black text-[#8C6239]">Fine Ingredients</div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Rare botanicals, woody resins and luminous amber for a refined experience.</p>
            </div>
            <div className="rounded-3xl bg-white/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:bg-zinc-950/90">
              <div className="mb-3 text-4xl font-black text-[#8C6239]">Delivered Luxuriously</div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Premium packaging and thoughtful service, from first click to your doorstep.</p>
            </div>
            <div className="rounded-3xl bg-white/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:bg-zinc-950/90">
              <div className="mb-3 text-4xl font-black text-[#8C6239]">Built to Last</div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Long-lasting fragrance compositions that evolve beautifully throughout the day.</p>
            </div>
          </div>
        </div>
      </section>

      <ShopSection />
      <StyleCarousel />
    </>
  )
}

export default Home
