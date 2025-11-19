import React, { useMemo, useState } from 'react';
import { useProducts } from '../context/ProductContext';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import ProductList from '../components/ProductList';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 6;

const HomePage: React.FC = () => {
  const { state } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('Tất cả');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let items = state.products.slice();
    if (search.trim()) {
      const s = search.toLowerCase();
      items = items.filter(p => p.ten.toLowerCase().includes(s));
    }
    if (category && category !== 'Tất cả') items = items.filter(p => p.danhMuc === category);
    if (minPrice !== '') items = items.filter(p => p.gia >= Number(minPrice));
    if (maxPrice !== '') items = items.filter(p => p.gia <= Number(maxPrice));
    return items;
  }, [state.products, search, category, minPrice, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const itemsToShow = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div>
      <div className="controls">
        <SearchBar value={search} onChange={v => { setSearch(v); setPage(1); }} />
        <FilterPanel
          category={category}
          onCategoryChange={c => { setCategory(c); setPage(1); }}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinChange={v => { setMinPrice(v); setPage(1); }}
          onMaxChange={v => { setMaxPrice(v); setPage(1); }}
        />
      </div>

      <p>Tổng sản phẩm: <strong>{filtered.length}</strong> | Trang {currentPage} / {totalPages}</p>

      <ProductList products={itemsToShow} />

      <Pagination current={currentPage} totalPages={totalPages} onPageChange={(p) => setPage(p)} />
    </div>
  );
};

export default HomePage;
