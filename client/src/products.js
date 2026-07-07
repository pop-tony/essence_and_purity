export const allProducts = [
  {
    id: 1,
    name: "Velvet Iris Eau de Parfum",
    price: 320,
    salePrice: 280,
    category: "Floral",
    tag: "Bestseller",
    new: true,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Classic Bloom", hex: "#D6A17A" },
      { name: "Velvet Amber", hex: "#8A5D3B" },
      { name: "Midnight Petal", hex: "#B36D93" }
    ],
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800",
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800"
    ],
    description: "A luminous floral blend of iris, rose, and golden amber. Soft, intimate, and endlessly elegant.",
    details: [
      "Top notes: Bergamot, Pear",
      "Heart notes: Iris, Rose, Jasmine",
      "Base notes: Amber, Sandalwood, Vanilla"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["new", "bestseller", "floral"]
  },
  {
    id: 2,
    name: "Oud Noir Intense",
    price: 360,
    salePrice: null,
    category: "Woody",
    tag: "New In",
    new: true,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Spiced Oud", hex: "#7A4C2B" },
      { name: "Leather Veil", hex: "#2B1F18" }
    ],
    images: [
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
    ],
    description: "A smoky, resinous wood fragrance with saffron, oud, and suede that feels rich and modern.",
    details: [
      "Top notes: Saffron, Cardamom",
      "Heart notes: Oud, Cedarwood",
      "Base notes: Leather, Vanilla, Tonka Bean"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["new", "woody"]
  },
  {
    id: 3,
    name: "Golden Solstice Amber",
    price: 310,
    salePrice: 275,
    category: "Oriental",
    tag: "Limited",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Warm Amber", hex: "#C2884A" },
      { name: "Spice Veil", hex: "#6E3E1F" }
    ],
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
      "https://images.unsplash.com/photo-1531991435435-4e7fc106b16d?w=800"
    ],
    description: "A rich amber orientation of vanilla, resin, and incense that glows softly on the skin.",
    details: [
      "Top notes: Mandarin, Pink Pepper",
      "Heart notes: Amber, Labdanum",
      "Base notes: Vanilla, Benzoin, Incense"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["limited", "oriental"]
  },
  {
    id: 4,
    name: "Ocean Muse Cologne",
    price: 220,
    salePrice: null,
    category: "Fresh",
    tag: "New Arrival",
    new: true,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Marine Breeze", hex: "#76A7C9" },
      { name: "Citrus Mist", hex: "#F4C966" }
    ],
    images: [
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
    ],
    description: "A crisp aquatic blend with citrus, jasmine, and cedar for a polished daytime scent.",
    details: [
      "Top notes: Bergamot, Sea Salt",
      "Heart notes: Jasmine, Water Lily",
      "Base notes: Cedarwood, Musk"
    ],
    seller: "Essence & Purity",
    featured: false,
    tags: ["new", "fresh"]
  },
  {
    id: 5,
    name: "Silk Ember Parfum",
    price: 340,
    salePrice: 300,
    category: "Amber",
    tag: "Editor’s Pick",
    new: false,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Velvet Smoke", hex: "#A15D3B" },
      { name: "Cashmere Oud", hex: "#6A472F" }
    ],
    images: [
      "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800",
      "https://images.unsplash.com/photo-1519863916201-7da35c9fc034?w=800"
    ],
    description: "A sensual amber parfum wrapped in leather, sandalwood, and warm spice.",
    details: [
      "Top notes: Pink Pepper, Apricot",
      "Heart notes: Leather, Amber",
      "Base notes: Sandalwood, Vanilla"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["amber", "editor"]
  },
  {
    id: 6,
    name: "Garden Reverie Eau de Parfum",
    price: 290,
    salePrice: null,
    category: "Floral",
    tag: "Fresh",
    new: false,
    sizes: ["30ml", "50ml"],
    colors: [
      { name: "Rose Dew", hex: "#D99DBB" },
      { name: "Green Petal", hex: "#7A9B5A" }
    ],
    images: [
      "https://images.unsplash.com/photo-1515484470467-3f23c3806ac2?w=800",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
    ],
    description: "A luminous floral bouquet of jasmine, rose, and soft green accords built for everyday elegance.",
    details: [
      "Top notes: Lily of the Valley, Green Accord",
      "Heart notes: Rose, Jasmine",
      "Base notes: White Musk, Cedar"
    ],
    seller: "Essence & Purity",
    featured: false,
    tags: ["floral", "fresh"]
  },
  {
    id: 7,
    name: "Midnight Vetiver Reserve",
    price: 305,
    salePrice: 275,
    category: "Woody",
    tag: "Best Seller",
    new: false,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Smoked Vetiver", hex: "#3E3227" },
      { name: "Amber Woods", hex: "#7A5932" }
    ],
    images: [
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57?w=800"
    ],
    description: "Earthy vetiver and cedar with a subtle tobacco warmth for a polished evening scent.",
    details: [
      "Top notes: Grapefruit, Black Pepper",
      "Heart notes: Vetiver, Cedar",
      "Base notes: Tobacco, Ambergris"
    ],
    seller: "Essence & Purity",
    featured: false,
    tags: ["woody", "sale"]
  },
  {
    id: 8,
    name: "Citrus Atelier Eau de Toilette",
    price: 210,
    salePrice: null,
    category: "Fresh",
    tag: "Classic",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Grapefruit Bloom", hex: "#F8C66A" },
      { name: "Mint Lift", hex: "#86B98A" }
    ],
    images: [
      "https://images.unsplash.com/photo-1514858157335-612f238f1fbd?w=800",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800"
    ],
    description: "Bright citrus with herbal freshness and luminous musk for an effortlessly chic daytime scent.",
    details: [
      "Top notes: Grapefruit, Mandarin",
      "Heart notes: Mint, Basil",
      "Base notes: Cedar, Musk"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["fresh", "classic"]
  },
  {
    id: 9,
    name: "Vanilla Cashmere Elixir",
    price: 330,
    salePrice: 295,
    category: "Oriental",
    tag: "Luxury",
    new: false,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Soft Vanilla", hex: "#D9B48F" },
      { name: "Saffron Glow", hex: "#C17C3E" }
    ],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800"
    ],
    description: "A cozy oriental with creamy vanilla, saffron, and cashmere wood for warm, sophisticated wear.",
    details: [
      "Top notes: Cardamom, Pink Pepper",
      "Heart notes: Vanilla, Benzoin",
      "Base notes: Cashmere Wood, Amber"
    ],
    seller: "Essence & Purity",
    featured: false,
    tags: ["oriental", "luxury"]
  },
  {
    id: 10,
    name: "Pure Santal Unisex",
    price: 295,
    salePrice: null,
    category: "Unisex",
    tag: "Modern",
    new: true,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Creamy Sandalwood", hex: "#B2886A" },
      { name: "Cardamom Silk", hex: "#9E5A3F" }
    ],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800"
    ],
    description: "A refined blend of sandalwood, spice and white musk designed for any gender and every occasion.",
    details: [
      "Top notes: Cardamom, Bergamot",
      "Heart notes: Sandalwood, Violet Leaf",
      "Base notes: White Musk, Cedar"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["unisex", "modern"]
  },
  {
    id: 11,
    name: "Moonlight & Musk",
    price: 345,
    salePrice: null,
    category: "Amber",
    tag: "Signature",
    new: false,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Moon Musk", hex: "#9D7B68" },
      { name: "Noir Lace", hex: "#3B2A24" }
    ],
    images: [
      "https://images.unsplash.com/photo-1518655048521-f130df041f66?w=800",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57?w=800"
    ],
    description: "Seductive amber and musk with whispering florals for an intimate evening aura.",
    details: [
      "Top notes: Blackcurrant, Rose",
      "Heart notes: Musk, Orchid",
      "Base notes: Amber, Tonka Bean"
    ],
    seller: "Essence & Purity",
    featured: false,
    tags: ["amber", "signature"]
  },
  {
    id: 12,
    name: "Maison Gift Set",
    price: 520,
    salePrice: 475,
    category: "Gift Sets",
    tag: "Deluxe",
    new: true,
    sizes: ["15ml", "15ml", "15ml"],
    colors: [
      { name: "Petal Bloom", hex: "#E4B7B0" },
      { name: "Spice Noir", hex: "#5F4235" },
      { name: "Sea Whisper", hex: "#7AB1D3" }
    ],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800"
    ],
    description: "A curated gift set with three signature travel scents in luxurious presentation.",
    details: [
      "Includes three 15ml travel sprays",
      "Luxury gift packaging",
      "Limited edition"
    ],
    seller: "Essence & Purity",
    featured: true,
    tags: ["gift", "deluxe"]
  }
];
