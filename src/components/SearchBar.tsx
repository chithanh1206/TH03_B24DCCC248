import React from 'react';

const SearchBar: React.FC<{ value: string; onChange: (v: string) => void }> = ({ value, onChange }) => {
  return (
    <input className="input" placeholder="Tìm sản phẩm..." value={value} onChange={e => onChange(e.target.value)} />
  );
};

export default SearchBar;
