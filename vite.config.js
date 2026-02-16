import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    // Serve static sub-apps at /resume/ and /jobs/ so they don't get the SPA index (blank page)
    {
      name: 'serve-subapps',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url?.split('?')[0] || ''
          if (url === '/resume' || url === '/resume/') {
            req.url = '/resume/index.html'
          } else if (url === '/jobs' || url === '/jobs/') {
            req.url = '/jobs/index.html'
          }
          next()
        })
      },
    },
  ],
})
