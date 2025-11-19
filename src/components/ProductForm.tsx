import React, { useState } from 'react';
import { Category } from '../types';

type FormValues = {
  ten: string;
  danhMuc: Category;
  gia: number | '';
  soLuong: number | '';
  moTa: string;
};

const CATEGORIES: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const validate = (vals: FormValues) => {
  const errors: Record<string, string> = {};
  if (!vals.ten || vals.ten.trim().length < 3) errors.ten = 'Tên sản phẩm bắt buộc, tối thiểu 3 ký tự';
  if (vals.gia === '' || Number(vals.gia) <= 0 || isNaN(Number(vals.gia))) errors.gia = 'Giá là số dương bắt buộc';
  if (vals.soLuong === '' || !Number.isInteger(Number(vals.soLuong)) || Number(vals.soLuong) < 0) errors.soLuong = 'Số lượng là số nguyên dương';
  if (!vals.danhMuc) errors.danhMuc = 'Phải chọn danh mục';
  return errors;
};

const ProductForm: React.FC<{ initial?: Partial<FormValues>; onSubmit: (vals: FormValues) => void }> = ({ initial, onSubmit }) => {
  const [vals, setVals] = useState<FormValues>({
    ten: initial?.ten ?? '',
    danhMuc: (initial?.danhMuc as Category) ?? 'Điện tử',
    gia: initial?.gia ?? '',
    soLuong: initial?.soLuong ?? '',
    moTa: initial?.moTa ?? ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (k: keyof FormValues, v: any) => setVals(prev => ({ ...prev, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(vals);
    setErrors(err);
    if (Object.keys(err).length === 0) {
      onSubmit({ ...vals, gia: Number(vals.gia), soLuong: Number(vals.soLuong) });
    }
  };

  return (
    <form onSubmit={submit} className="form">
      <label>Tên sản phẩm</label>
      <input value={vals.ten} onChange={e => handleChange('ten', e.target.value)} />
      {errors.ten && <div className="error">{errors.ten}</div>}

      <label>Danh mục</label>
      <select value={vals.danhMuc} onChange={e => handleChange('danhMuc', e.target.value as Category)}>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}

      <label>Giá</label>
      <input type="number" value={vals.gia === '' ? '' : vals.gia} onChange={e => handleChange('gia', e.target.value === '' ? '' : Number(e.target.value))} />
      {errors.gia && <div className="error">{errors.gia}</div>}

      <label>Số lượng</label>
      <input type="number" value={vals.soLuong === '' ? '' : vals.soLuong} onChange={e => handleChange('soLuong', e.target.value === '' ? '' : Number(e.target.value))} />
      {errors.soLuong && <div className="error">{errors.soLuong}</div>}

      <label>Mô tả</label>
      <textarea value={vals.moTa} onChange={e => handleChange('moTa', e.target.value)} />

      <div style={{ marginTop: 12 }}>
        <button type="submit">Lưu</button>
      </div>
    </form>
  );
};

export default ProductForm;
