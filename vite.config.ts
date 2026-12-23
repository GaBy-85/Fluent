import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Debe coincidir exactamente con el nombre del repositorio: /Fluent/
export default defineConfig({ plugins: [react()], base: '/Fluent/' })
