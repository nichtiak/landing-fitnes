import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
	plugins: [tailwindcss(), react()],
	base: '/landing-fitnes/',
	server: {
		proxy: {
			'/api': {
				target: 'https://t-core.fit-hub.pro',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ''),
			},
		},
	},
})
