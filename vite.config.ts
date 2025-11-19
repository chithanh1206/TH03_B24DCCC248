import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,    // port mặc định, bạn có thể đổi
    host: true,    // cho phép truy cập qua localhost + IP máy
    open: true     // tự mở trình duyệt khi chạy dev
  }
});
