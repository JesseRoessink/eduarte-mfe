import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 4200,
    cors: true
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: 'src/main.ts',
      output: {
        entryFileNames: 'main.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    }
  },
  // Redirect /main.js to the actual entry point in dev mode
  plugins: [{
    name: 'redirect-main-js',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/main.js') {
          req.url = '/src/main.ts';
        }
        if (req.url === '/styles.css') {
          req.url = '/src/styles.css';
        }
        next();
      });
    }
  }]
});
