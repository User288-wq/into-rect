// =le TYPES =
export interface MenuListe {
  id: number;
  title: string;
  link: string;
}

export interface SoxnaItem {
  id: number;
  title: string;
  description: string;
  color: string;
}

// = la data =
export const menuListes: MenuListe[] = [
  { id: 1, title: 'Home', link: '#' },
  { id: 2, title: 'About', link: '#' },
  { id: 3, title: 'Services', link: '#' },
  { id: 4, title: 'Blog', link: '#' },
  { id: 5, title: 'Contact', link: '#' },
];

export const soxna: SoxnaItem[] = [
  {
    id: 1,
    title: 'Pour découvrir',
    description: 'Vos objets publicitaires',
    color: 'bg-red-400',
  },
  {
    id: 2,
    title: 'Pour découvrir',
    description: 'Vos objets publicitaires',
    color: 'bg-purple-400',
  },
  {
    id: 3,
    title: 'Pour découvrir',
    description: 'Vos objets publicitaires',
    color: 'bg-blue-400',
  },
  {
    id: 4,
    title: 'Pour découvrir',
    description: 'Vos objets publicitaires',
    color: 'bg-yellow-400',
  },
];
