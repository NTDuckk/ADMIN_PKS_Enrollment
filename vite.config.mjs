import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_API_URL', 'ENROLLMENT_API_TARGET']);
  const apiUrl = new URL(env.ENROLLMENT_API_TARGET || env.VITE_API_URL || 'http://127.0.0.1:5000/api');
  if (apiUrl.hostname === 'localhost') apiUrl.hostname = '127.0.0.1';
  const proxy = { '/api': apiUrl.origin };

  return {
    plugins: [react()],
    server: { host: '127.0.0.1', port: 3041, strictPort: true, proxy },
    preview: { host: '127.0.0.1', proxy },
  };
});
