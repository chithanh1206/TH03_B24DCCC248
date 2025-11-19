import React from 'react';
import { Product } from '../types';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { deleteProduct } = useProducts();
  const navigate = useNavigate();

  const onDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) deleteProduct(product.id);
  };

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>SL:</strong> {product.soLuong}</p>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <div className="card-actions">
        <Link to={`/products/${product.id}`} className="btn-link">Chi tiết</Link>
        <button className="btn" onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
        <button className="btn danger" onClick={onDelete}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;
