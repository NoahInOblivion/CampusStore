export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Study & Stationery
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'Spiral Ruled Notebook',
    price: 149,
    quantity: 'Pack of 3 (A4)',
    image: 'prod-notebook',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Smooth Gel Pen Set',
    price: 75,
    quantity: '5 Pens (Blue/Black)',
    image: 'prod-pens',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Pastel Highlighter Pack',
    price: 99,
    quantity: 'Set of 4',
    image: 'prod-highlighters',
  },

  // Campus Snacks
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Midnight Ramen Cup',
    price: 45,
    quantity: '70 g Cup',
    image: 'prod-ramen',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Roasted Almond Trail Mix',
    price: 120,
    quantity: '150 g Pouch',
    image: 'prod-trailmix',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Dark Choco Oat Bars',
    price: 110,
    quantity: 'Box of 3',
    image: 'prod-oatbars',
  },

  // Bottles & Mugs
  {
    id: 'p7',
    categoryId: 'bottles',
    name: 'Insulated Steel Flask',
    price: 499,
    quantity: '750 ml',
    image: 'prod-flask',
  },
  {
    id: 'p8',
    categoryId: 'bottles',
    name: 'Leakproof Sipper Bottle',
    price: 249,
    quantity: '1 Litre',
    image: 'prod-sipper',
  },
  {
    id: 'p9',
    categoryId: 'bottles',
    name: 'Ceramic Study Mug',
    price: 199,
    quantity: '350 ml',
    image: 'prod-mug',
  },

  // Room Essentials
  {
    id: 'p10',
    categoryId: 'room',
    name: 'Clip-On LED Study Lamp',
    price: 449,
    quantity: 'USB Rechargeable',
    image: 'prod-lamp',
  },
  {
    id: 'p11',
    categoryId: 'room',
    name: 'Foldable Laundry Basket',
    price: 299,
    quantity: '45 L Mesh',
    image: 'prod-laundry',
  },
  {
    id: 'p12',
    categoryId: 'room',
    name: '4-Socket Extension Strip',
    price: 399,
    quantity: '2 m Cord',
    image: 'prod-extension',
  },
];
