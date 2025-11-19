import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

const ProductList: React.FC<{ products: Product[] }> = ({ products }) => {
  if (products.length === 0) return <p>Không có sản phẩm phù hợp.</p>;
  return <div className="grid-3">{products.map(p => <ProductCard product={p} key={p.id} />)}</div>;
};

export default ProductList;
