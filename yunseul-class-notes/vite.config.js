import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { canConnect } from './src/lib/config.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  if (mode === 'portfolio' && !canConnect(
    env.VITE_SUPABASE_URL?.trim(), env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim(),
  )) {
    throw new Error('먼저 .env.local에 Supabase 프로젝트 URL과 Publishable key를 등록해 주세요.');
  }

  return {
    base: './',
    plugins: [react()],
    build: {
      rollupOptions: {
        output: { manualChunks: { supabase: ['@supabase/supabase-js'] } },
      },
    },
  };
});
