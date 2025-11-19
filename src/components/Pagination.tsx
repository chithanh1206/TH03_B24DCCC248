import React from 'react';

const Pagination: React.FC<{ current: number; totalPages: number; onPageChange: (p: number) => void }> = ({ current, totalPages, onPageChange }) => {
  const pages = Array.from({length: totalPages}, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button onClick={() => onPageChange(Math.max(1, current - 1))} disabled={current === 1}>Previous</button>
      {pages.map(p => <button key={p} onClick={() => onPageChange(p)} className={p === current ? 'active' : ''}>{p}</button>)}
      <button onClick={() => onPageChange(Math.min(totalPages, current + 1))} disabled={current === totalPages}>Next</button>
    </div>
  );
};

export default Pagination;
