export const PROJECT_META = [
  {
    id: 1,
    slug: "homestay-in-jogja",
    title: "Homestay in Jogja",
    category: "Situs Perhotelan",
    color: "bg-teal-400",
    img: "/projects/homestay_in_jogja.webp",
  },
  {
    id: 2,
    slug: "laras-house",
    title: "Laras House",
    category: "Situs Perhotelan",
    color: "bg-amber-700",
    img: "/projects/laras.webp",
  },
  {
    id: 3,
    slug: "elevate-english",
    title: "Elevate English",
    category: "Situs Pendidikan",
    color: "bg-blue-500",
    img: "/projects/english.webp",
  },
];

export const PROJECT_META_BY_SLUG = PROJECT_META.reduce((accumulator, item) => {
  accumulator[item.slug] = item;
  return accumulator;
}, {});
