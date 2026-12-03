export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Study & Stationery',
    image: 'cat-stationery',
  },
  {
    id: 'snacks',
    name: 'Campus Snacks',
    image: 'cat-snacks',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'cat-bottles',
  },
  {
    id: 'room',
    name: 'Room Essentials',
    image: 'cat-room',
  },
];
