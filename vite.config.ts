import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// We removed vite-tsconfig-paths, as it's not needed for this simple setup

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
