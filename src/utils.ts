import { Product } from './types';
const KEY = 'products_v1';

export const loadProducts = (): Product[] | null => {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Product[];
  } catch {
    return null;
  }
};

export const saveProducts = (items: Product[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
};
