import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [react()],
	build: { outDir: 'build' },
	css: {
		preprocessorOptions: {
			// The stylesheets still use @import, which Sass 1.x supports but warns about
			scss: { silenceDeprecations: ['import'] }
		}
	}
})
