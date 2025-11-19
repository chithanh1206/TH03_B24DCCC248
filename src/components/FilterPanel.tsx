import React from 'react';
import { Category } from '../types';

const CATEGORIES = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'] as const;

const FilterPanel: React.FC<{
  category: string;
  onCategoryChange: (c: string) => void;
  minPrice: number | '';
  maxPrice: number | '';
  onMinChange: (v: number | '') => void;
  onMaxChange: (v: number | '') => void;
}> = ({ category, onCategoryChange, minPrice, maxPrice, onMinChange, onMaxChange }) => {
  return (
    <div className="filter-panel">
      <select value={category} onChange={e => onCategoryChange(e.target.value)}>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input className="input-sm" type="number" placeholder="Min giá" value={minPrice === '' ? '' : minPrice} onChange={e => onMinChange(e.target.value === '' ? '' : Number(e.target.value))} />
      <input className="input-sm" type="number" placeholder="Max giá" value={maxPrice === '' ? '' : maxPrice} onChange={e => onMaxChange(e.target.value === '' ? '' : Number(e.target.value))} />
    </div>
  );
};

export default FilterPanel;
