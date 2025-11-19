import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const { state } = useProducts();
  const navigate = useNavigate();

  const product = state.products.find(p => p.id === Number(id));
  if (!product) return <p>Không tìm thấy sản phẩm.</p>;

  return (
    <div>
      <button onClick={() => navigate(-1)}>Quay lại</button>
      <h2>{product.ten}</h2>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
    </div>
  );
};

export default ProductDetailPage;
