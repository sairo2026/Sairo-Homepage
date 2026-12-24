/* Vite 설정. 리액트 플러그인만 씁니다. */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
