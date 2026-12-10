export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'p01', categoryId: 'stationery', name: 'Graph Notebook', price: 85, quantity: '200 pages', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80' },
  { id: 'p02', categoryId: 'stationery', name: 'Fine Tip Pen Set', price: 120, quantity: 'Pack of 5', image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80' },
  { id: 'p03', categoryId: 'stationery', name: 'Pastel Highlighters', price: 95, quantity: 'Set of 4', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80' },
  { id: 'p04', categoryId: 'study-gear', name: 'Foldable Laptop Stand', price: 649, quantity: 'Aluminium', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80' },
  { id: 'p05', categoryId: 'study-gear', name: 'Desk Study Lamp', price: 499, quantity: 'USB powered', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80' },
  { id: 'p06', categoryId: 'study-gear', name: 'Focus Timer', price: 299, quantity: '60 minute dial', image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80' },
  { id: 'p07', categoryId: 'campus-snacks', name: 'Roasted Makhana', price: 65, quantity: '80 g pouch', image: 'https://images.unsplash.com/photo-1599599810694-b5ac4ddc6c71?auto=format&fit=crop&w=800&q=80' },
  { id: 'p08', categoryId: 'campus-snacks', name: 'Trail Mix', price: 90, quantity: '100 g pouch', image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=800&q=80' },
  { id: 'p09', categoryId: 'campus-snacks', name: 'Dark Chocolate Bites', price: 110, quantity: 'Pack of 6', image: 'https://images.unsplash.com/photo-1548907040-4d42baa861ee?auto=format&fit=crop&w=800&q=80' },
  { id: 'p10', categoryId: 'drinkware', name: 'Steel Water Bottle', price: 349, quantity: '750 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80' },
  { id: 'p11', categoryId: 'drinkware', name: 'Insulated Travel Mug', price: 425, quantity: '350 ml', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80' },
  { id: 'p12', categoryId: 'drinkware', name: 'Foldable Cup', price: 199, quantity: '250 ml', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80' },
  { id: 'p13', categoryId: 'room-essentials', name: 'Clip Reading Light', price: 279, quantity: 'Rechargeable', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80' },
  { id: 'p14', categoryId: 'room-essentials', name: 'Canvas Storage Caddy', price: 325, quantity: 'Medium', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80' },
  { id: 'p15', categoryId: 'room-essentials', name: 'Laundry Tote', price: 249, quantity: 'Foldable', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80' },
];
