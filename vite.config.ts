import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Явный IPv4-адрес: на некоторых машинах localhost превращается в ::1
    // (IPv6), и браузер не может достучаться до сервера.
    host: '127.0.0.1',
  },
});
