import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { Product, State } from '../types';
import { productReducer } from './productReducer';
import { initialProducts } from '../data/initialProducts';
import { loadProducts, saveProducts } from '../utils';

type ProductContextType = {
  state: State;
  addProduct: (p: Omit<Product, 'id'>) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: number) => void;
  nextId: () => number;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = (): ProductContextType => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used within ProductProvider');
  return ctx;
};

const initialState: State = { products: [] };

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const persisted = loadProducts();
  const [state, dispatch] = useReducer(productReducer, { ...initialState, products: persisted ?? initialProducts });

  useEffect(() => {
    saveProducts(state.products);
  }, [state.products]);

  const nextId = () => state.products.reduce((m, p) => Math.max(m, p.id), 0) + 1;

  const addProduct = (p: Omit<Product, 'id'>) => {
    const product: Product = { id: nextId(), ...p };
    dispatch({ type: 'ADD', payload: product });
  };

  const updateProduct = (p: Product) => dispatch({ type: 'UPDATE', payload: p });

  const deleteProduct = (id: number) => dispatch({ type: 'DELETE', payload: id });

  return (
    <ProductContext.Provider value={{ state, addProduct, updateProduct, deleteProduct, nextId }}>
      {children}
    </ProductContext.Provider>
  );
};
