export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80' },
  { id: 'study-gear', name: 'Study Gear', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80' },
  { id: 'campus-snacks', name: 'Campus Snacks', image: 'https://images.unsplash.com/photo-1621939514649-280e2aa2f1fe?auto=format&fit=crop&w=800&q=80' },
  { id: 'drinkware', name: 'Bottles & Mugs', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80' },
  { id: 'room-essentials', name: 'Room Essentials', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80' },
];
