export const categories = [
  { id: "all", name: "Todos" },
  { id: "flowers", name: "Flores" },
  { id: "plants", name: "Plantas" },
  { id: "arrangements", name: "Arreglos" },
  { id: "dried", name: "Flores secas" },
];

export const products = [
  {
    id: "fl-001",
    name: "Velvet Orchid",
    scientificName: "Phalaenopsis",

    price: 680,
    currency: "MXN",
    description:
      "Orquídea de tonos violetas profundos. Una pieza elegante para espacios íntimos y sofisticados.",

    featured: true,
    available: true,
  },
  {
    id: "fl-002",
    name: "Midnight Roses",
    scientificName: "Rosa hybrida",

    price: 950,
    currency: "MXN",
    description:
      "Arreglo de rosas en tonos vino y púrpura, acompañado de follaje natural.",

    featured: true,
    available: true,
  },
  {
    id: "fl-003",
    name: "Dark Orchid",
    scientificName: "Phalaenopsis",

    price: 780,
    currency: "MXN",
    description:
      "Orquídea de flores oscuras con una presencia sutil y extraordinaria.",

    featured: true,
    available: true,
  },
  {
    id: "fl-004",
    name: "Eternal Bloom",
    scientificName: "Rosa preservada",

    price: 520,
    currency: "MXN",
    description:
      "Rosa preservada en tonos lavanda. Belleza natural que permanece en el tiempo.",

    featured: false,
    available: true,
  },
  {
    id: "fl-005",
    name: "Nocturne Bouquet",
    scientificName: "Selección floral",

    price: 1250,
    currency: "MXN",
    description:
      "Composición floral de temporada con texturas delicadas y tonos profundos.",

    featured: true,
    available: true,
  },
  {
    id: "fl-006",
    name: "Purple Silence",
    scientificName: "Flor ornamental",

    price: 390,
    currency: "MXN",
    description:
      "Una flor de tonos violetas para quienes encuentran belleza en los pequeños detalles.",

    featured: false,
    available: true,
  },
];

export const getFeaturedProducts = () =>
  products.filter((product) => product.featured);

export const getProductsByCategory = (category) =>
  category === "all"
    ? products
    : products.filter((product) => product.category === category);

export const getProductById = (id) =>
  products.find((product) => product.id === id);

export const flowerImages = [
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=85",
];
