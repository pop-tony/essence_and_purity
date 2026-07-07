export const allProducts = [
  {
    id: 1,
    name: "Velvet Iris Eau de Parfum",
    price: 320,
    salePrice: 280,
    category: "Floral",
    concentration: "Eau de Parfum",
    gender: "Women",
    tag: "Bestseller",
    new: true,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Classic Bloom", hex: "#D6A17A" },
      { name: "Velvet Amber", hex: "#8A5D3B" },
      { name: "Midnight Petal", hex: "#B36D93" }
    ],
    images: [
      "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A luminous floral blend of iris, rose, and golden amber. Soft, intimate, and endlessly elegant.",
    details: [
      "Top notes: Bergamot, Pear",
      "Heart notes: Iris, Rose, Jasmine",
      "Base notes: Amber, Sandalwood, Vanilla"
    ],
    longevity: "6-8 hours",
    sillage: "Moderate",
    season: ["Spring", "Fall"],
    releaseYear: 2023,
    crueltyFree: true,
    vegan: true,
    sku: "EP-VI-001",
    stock: 42,
    rating: 4.8,
    reviewCount: 214,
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
    concentration: "Extrait de Parfum",
    gender: "Unisex",
    tag: "New In",
    new: true,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Spiced Oud", hex: "#7A4C2B" },
      { name: "Leather Veil", hex: "#2B1F18" }
    ],
    images: [
      "https://images.pexels.com/photos/8361478/pexels-photo-8361478.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/755992/pexels-photo-755992.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A smoky, resinous wood fragrance with saffron, oud, and suede that feels rich and modern.",
    details: [
      "Top notes: Saffron, Cardamom",
      "Heart notes: Oud, Cedarwood",
      "Base notes: Leather, Vanilla, Tonka Bean"
    ],
    longevity: "10+ hours",
    sillage: "Strong",
    season: ["Fall", "Winter"],
    releaseYear: 2024,
    crueltyFree: true,
    vegan: false,
    sku: "EP-ON-002",
    stock: 28,
    rating: 4.9,
    reviewCount: 156,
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
    concentration: "Eau de Parfum",
    gender: "Unisex",
    tag: "Limited",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Warm Amber", hex: "#C2884A" },
      { name: "Spice Veil", hex: "#6E3E1F" }
    ],
    images: [
      "https://images.pexels.com/photos/932577/pexels-photo-932577.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A rich amber orientation of vanilla, resin, and incense that glows softly on the skin.",
    details: [
      "Top notes: Mandarin, Pink Pepper",
      "Heart notes: Amber, Labdanum",
      "Base notes: Vanilla, Benzoin, Incense"
    ],
    longevity: "8-10 hours",
    sillage: "Moderate to Strong",
    season: ["Fall", "Winter"],
    releaseYear: 2022,
    crueltyFree: true,
    vegan: true,
    sku: "EP-GS-003",
    stock: 15,
    rating: 4.7,
    reviewCount: 189,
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
    concentration: "Eau de Toilette",
    gender: "Men",
    tag: "New Arrival",
    new: true,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Marine Breeze", hex: "#76A7C9" },
      { name: "Citrus Mist", hex: "#F4C966" }
    ],
    images: [
      "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/8129903/pexels-photo-8129903.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A crisp aquatic blend with citrus, jasmine, and cedar for a polished daytime scent.",
    details: [
      "Top notes: Bergamot, Sea Salt",
      "Heart notes: Jasmine, Water Lily",
      "Base notes: Cedarwood, Musk"
    ],
    longevity: "4-6 hours",
    sillage: "Light to Moderate",
    season: ["Spring", "Summer"],
    releaseYear: 2024,
    crueltyFree: true,
    vegan: true,
    sku: "EP-OM-004",
    stock: 67,
    rating: 4.5,
    reviewCount: 98,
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
    concentration: "Parfum",
    gender: "Unisex",
    tag: "Editor’s Pick",
    new: false,
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Velvet Smoke", hex: "#A15D3B" },
      { name: "Cashmere Oud", hex: "#6A472F" }
    ],
    images: [
      "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A sensual amber parfum wrapped in leather, sandalwood, and warm spice.",
    details: [
      "Top notes: Pink Pepper, Apricot",
      "Heart notes: Leather, Amber",
      "Base notes: Sandalwood, Vanilla"
    ],
    longevity: "12+ hours",
    sillage: "Strong",
    season: ["Fall", "Winter", "Night"],
    releaseYear: 2021,
    crueltyFree: true,
    vegan: false,
    sku: "EP-SE-005",
    stock: 31,
    rating: 4.9,
    reviewCount: 302,
    seller: "Essence & Purity",
    featured: true,
    tags: ["amber", "editor"]
  },
  {
    id: 6,
    name: "White Oud Signature",
    price: 360,
    salePrice: 330,
    category: "Unisex",
    concentration: "Eau de Parfum",
    gender: "Unisex",
    tag: "Premium",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Pearl White", hex: "#EFE8E2" },
      { name: "Oud Brown", hex: "#533E31" },
      { name: "Silver Mist", hex: "#D4D4D4" }
    ],
    images: [
      "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6621325/pexels-photo-6621325.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A balanced unisex perfume with creamy oud, white florals, and suede for timeless sophistication.",
    details: [
      "Top notes: Cardamom, Orange Blossom",
      "Heart notes: Oud, Tuberose, Jasmine",
      "Base notes: Sandalwood, Musk, Ambergris"
    ],
    longevity: "8-10 hours",
    sillage: "Moderate",
    season: ["All Season"],
    releaseYear: 2020,
    crueltyFree: true,
    vegan: false,
    sku: "EP-WO-006",
    stock: 24,
    rating: 4.8,
    reviewCount: 411,
    seller: "Essence & Purity",
    featured: true,
    tags: ["unisex", "bestseller"]
  },
  {
    id: 7,
    name: "Rose Petal Couture",
    price: 310,
    salePrice: null,
    category: "Floral",
    concentration: "Eau de Parfum",
    gender: "Women",
    tag: "Romantic",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Blush Rose", hex: "#E4A1B0" },
      { name: "Champagne", hex: "#F1D7B6" },
      { name: "Dew", hex: "#C9D8D5" }
    ],
    images: [
      "https://images.pexels.com/photos/264870/pexels-photo-264870.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/258244/pexels-photo-258244.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A couture rose fragrance layered with peony, lychee, and vanilla for lush, romantic warmth.",
    details: [
      "Top notes: Lychee, Bergamot",
      "Heart notes: Rose, Jasmine, Peony",
      "Base notes: Vanilla, Cedar, Musk"
    ],
    longevity: "6-8 hours",
    sillage: "Moderate",
    season: ["Spring", "Summer", "Date Night"],
    releaseYear: 2023,
    crueltyFree: true,
    vegan: true,
    sku: "EP-RP-007",
    stock: 53,
    rating: 4.6,
    reviewCount: 167,
    seller: "Essence & Purity",
    featured: false,
    tags: ["floral", "romantic"]
  },
  {
    id: 8,
    name: "Coconut Musk Solstice",
    price: 275,
    salePrice: 245,
    category: "Fresh",
    concentration: "Eau de Toilette",
    gender: "Unisex",
    tag: "Beach",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Sand", hex: "#E1C7A9" },
      { name: "Coconut Shell", hex: "#A37B5C" },
      { name: "Sea Glass", hex: "#8AC7C7" }
    ],
    images: [
      "https://images.pexels.com/photos/4110339/pexels-photo-4110339.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4110403/pexels-photo-4110403.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A tropical-fresh blend of coconut, lime, and white musk for bright, breezy days.",
    details: [
      "Top notes: Coconut, Lime, Green Tea",
      "Heart notes: Jasmine, Freesia, Ylang-Ylang",
      "Base notes: Musk, Cedarwood, Vanilla"
    ],
    longevity: "4-5 hours",
    sillage: "Light",
    season: ["Summer", "Vacation"],
    releaseYear: 2022,
    crueltyFree: true,
    vegan: true,
    sku: "EP-CM-008",
    stock: 71,
    rating: 4.4,
    reviewCount: 122,
    seller: "Essence & Purity",
    featured: false,
    tags: ["fresh", "summer"]
  },
  {
    id: 9,
    name: "Midnight Vetiver",
    price: 305,
    salePrice: 275,
    category: "Woody",
    concentration: "Eau de Parfum",
    gender: "Men",
    tag: "Evening",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Forest Night", hex: "#3E4A3A" },
      { name: "Plum", hex: "#6C4A5A" },
      { name: "Gold", hex: "#C9A16B" }
    ],
    images: [
      "https://images.pexels.com/photos/5217942/pexels-photo-5217942.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/5217954/pexels-photo-5217954.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A confident woody fragrance with vetiver, tobacco, and cedar for a dramatic midnight impression.",
    details: [
      "Top notes: Bergamot, Grapefruit",
      "Heart notes: Vetiver, Leather, Spice",
      "Base notes: Tobacco, Amber, Oakmoss"
    ],
    longevity: "8-10 hours",
    sillage: "Strong",
    season: ["Fall", "Winter", "Evening"],
    releaseYear: 2021,
    crueltyFree: true,
    vegan: false,
    sku: "EP-MV-009",
    stock: 36,
    rating: 4.7,
    reviewCount: 201,
    seller: "Essence & Purity",
    featured: false,
    tags: ["woody", "evening"]
  },
  {
    id: 10,
    name: "Spiced Vanilla Dream",
    price: 325,
    salePrice: 295,
    category: "Oriental",
    concentration: "Eau de Parfum",
    gender: "Women",
    tag: "Warm",
    new: false,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Ivory Vanilla", hex: "#F2E4D7" },
      { name: "Burnt Cinnamon", hex: "#A35839" },
      { name: "Honey", hex: "#D8A15B" }
    ],
    images: [
      "https://images.pexels.com/photos/932577/pexels-photo-932577.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A sweet-spicy perfume of vanilla, cinnamon, and patchouli that feels cozy yet indulgent.",
    details: [
      "Top notes: Cinnamon, Pink Pepper",
      "Heart notes: Vanilla, Jasmine, Heliotrope",
      "Base notes: Patchouli, Benzoin, Musk"
    ],
    longevity: "7-9 hours",
    sillage: "Moderate",
    season: ["Fall", "Winter", "Cozy"],
    releaseYear: 2022,
    crueltyFree: true,
    vegan: true,
    sku: "EP-SV-010",
    stock: 44,
    rating: 4.8,
    reviewCount: 278,
    seller: "Essence & Purity",
    featured: false,
    tags: ["oriental", "cozy"]
  },
  {
    id: 11,
    name: "Saffron & Cashmere",
    price: 355,
    salePrice: null,
    category: "Amber",
    concentration: "Parfum",
    gender: "Unisex",
    tag: "Luxury",
    new: true,
    sizes: ["30ml", "50ml", "100ml"],
    colors: [
      { name: "Cashmere", hex: "#D2B294" },
      { name: "Saffron", hex: "#E0964D" },
      { name: "Velvet", hex: "#68554C" }
    ],
    images: [
      "https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A warm amber fragrance woven with saffron, cashmere woods, and praline for intimate luxury.",
    details: [
      "Top notes: Saffron, Bergamot",
      "Heart notes: Jasmine, Tonka Bean, Almond",
      "Base notes: Cashmere Wood, Amber, Vanilla"
    ],
    longevity: "10-12 hours",
    sillage: "Strong",
    season: ["Fall", "Winter"],
    releaseYear: 2024,
    crueltyFree: true,
    vegan: false,
    sku: "EP-SC-011",
    stock: 19,
    rating: 4.9,
    reviewCount: 134,
    seller: "Essence & Purity",
    featured: true,
    tags: ["amber", "luxury"]
  },
  {
    id: 12,
    name: "Trio of Moments Gift Set",
    price: 475,
    salePrice: 425,
    category: "Gift Sets",
    concentration: "Eau de Parfum",
    gender: "Unisex",
    tag: "Deluxe",
    new: true,
    sizes: ["15ml", "15ml", "15ml"],
    colors: [
      { name: "Petal Bloom", hex: "#E4B7B0" },
      { name: "Spice Noir", hex: "#5F4235" },
      { name: "Sea Whisper", hex: "#7AB1D3" }
    ],
    images: [
      "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "A curated gift set with three signature travel sprays in a luxurious presentation.",
    details: [
      "Includes three 15ml travel sprays",
      "Premium gift packaging",
      "Limited edition set"
    ],
    longevity: "6-8 hours",
    sillage: "Moderate",
    season: ["All Season", "Gifting"],
    releaseYear: 2024,
    crueltyFree: true,
    vegan: true,
    sku: "EP-TM-012",
    stock: 22,
    rating: 4.7,
    reviewCount: 89,
    seller: "Essence & Purity",
    featured: true,
    tags: ["gift", "deluxe"]
  }
];
