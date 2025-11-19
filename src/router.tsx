import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout';
import HomePage from './pages/HomePage';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';
import ProductDetailPage from './pages/ProductDetailPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'add', element: <AddProductPage /> },
      { path: 'edit/:id', element: <EditProductPage /> },
      { path: 'products/:id', element: <ProductDetailPage /> }
    ]
  }
]);
