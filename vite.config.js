import { defineConfig } from 'vite';
import geo from 'vite-plugin-geo';
import react from '@vitejs/plugin-react'; // Assuming you have this

export default defineConfig({
  plugins: [
    react(), // Keep this if you already had it
    geo({
      domain: 'https://your-site.netlify.app', // Replace with your actual Netlify URL later
    }),
  ],
});
