import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const REPO_NAME = '2026-react-w7'; 

export default defineConfig(({ command }) => ({
  // 開發環境用 '/'，部署環境用 '/倉庫名/'
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
  plugins: [react()],
}));