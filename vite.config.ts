import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Ano gravado no build, igual no HTML pré-renderizado e no navegador.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  ssr: {
    // Os pacotes do Astryx importam CSS: o Vite precisa processá-los no build SSR.
    noExternal: [/^@astryxdesign\//],
  },
})
