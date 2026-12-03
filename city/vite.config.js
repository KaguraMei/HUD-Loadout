import {defineConfig} from 'vite';

// Serve the build beside the HUD so both use the same Three module and GLBs.
export default defineConfig({
  define: {'process.env.NODE_ENV': JSON.stringify('production')},
  build: {
    license:{fileName:'licenses.md'},
    lib: {entry:'src/app.jsx', formats:['es'], fileName:()=> 'quarter.js'},
    rollupOptions:{external:id=>id==='three'||id.startsWith('hud/')},
    outDir:'build'
  }
});
