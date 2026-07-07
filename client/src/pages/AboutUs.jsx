import React from 'react'
import { motion } from 'framer-motion';
import { Store, Users, Truck, ShieldCheck } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-black dark:text-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#9F2B68]/10 to-[#C9376E]/10 px-4 py-32 dark:from-zinc-900 dark:to-black">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <h1 className="mb-4 text-5xl font-black tracking-tight">About Essence & Purity</h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Modern perfumes shaped for the senses and the skin.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-16 rounded-2xl bg-zinc-50 p-8 dark:bg-zinc-900"
          >
            <h2 className="mb-4 text-2xl font-bold">Our Story</h2>
            <div className="space-y-4 text-zinc-700 dark:text-zinc-300">
              <p>
                Essence & Purity began from a simple belief: every scent should feel personal, polished, and unforgettable.
                We wanted more than perfumes that smell pretty — we wanted compositions with depth, presence, and lasting beauty.
              </p>
              <p>
                Our fragrances are built from premium ingredients, crafted to layer effortlessly with your mood and style.
                Every bottle is designed to deliver radiant elegance, whether you're stepping into a day at the office or an evening out.
              </p>
              <p>
                Join a new kind of perfumery where scent is both bold and refined, luxurious and wearable.
                Welcome to Essence & Purity.
              </p>
            </div>
          </motion.div>

          <div className="mb-16 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Store,
                title: 'Signature Scents',
                desc: 'Curated perfume blends that feel effortless, modern, and unmistakably luxurious.'
              },
              {
                icon: Users,
                title: 'Scent Experts',
                desc: 'Our fragrance team is here to help you find the perfect notes for every moment.'
              },
              {
                icon: Truck,
                title: 'Reliable Delivery',
                desc: 'Fast, tracked shipping across Ghana. Free delivery on orders over ₵500. Your scents arrive when promised.'
              },
              {
                icon: ShieldCheck,
                title: 'Fragrance Guarantee',
                desc: 'Not sure about a scent? Exchange within 7 days if it doesn’t feel right on your skin.'
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <item.icon className="mb-4 h-8 w-8 text-[#9F2B68]" />
                <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mx-auto max-w-4xl px-4 py-24 text-center">
            <h2 className="mb-6 text-4xl font-black">Join The Muses</h2>
            <p className="mb-8 text-lg text-zinc-600 dark:text-zinc-400">
              Be part of a community that shops with intention. Follow our journey and get first access to new drops.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a
                href="/shop"
                className="rounded-full bg-black px-8 py-4 font-bold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
              >
                Shop Collection
              </a>
              <a
                href="https://instagram.com/essencepurity" 
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-black px-8 py-4 font-bold text-black transition hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
              >
                Follow @essencepurity
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
