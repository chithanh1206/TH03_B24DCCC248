import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';

const EditProductPage: React.FC = () => {
  const { id } = useParams();
  const { state, updateProduct } = useProducts();
  const navigate = useNavigate();

  const product = state.products.find(p => p.id === Number(id));
  if (!product) return <p>Không tìm thấy sản phẩm.</p>;

  const onSubmit = (data: any) => {
    updateProduct({ id: product.id, ...data });
    navigate('/');
  };

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initial={product} onSubmit={onSubmit} />
    </div>
  );
};

export default EditProductPage;
