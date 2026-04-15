export type Pin = {
  id: string;
  name: string;
  description: string;
  position: [number, number];
  category?: 'favorite' | 'work' | 'other';
};
