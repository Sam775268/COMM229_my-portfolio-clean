import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  appType: 'spa'  // ✅ 告訴 Vite 所有路由都應 fallback 到 index.html
});