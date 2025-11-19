import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const AppLayout: React.FC = () => {
  return (
    <div className="container">
      <header className="header">
        <h1>Quản lý sản phẩm - TH03</h1>
        <nav>
          <Link to="/">Trang chủ</Link>
          <Link to="/add" className="ml">Thêm sản phẩm</Link>
        </nav>
      </header>

      <main style={{ marginTop: 16 }}>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
