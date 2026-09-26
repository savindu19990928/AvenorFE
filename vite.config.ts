import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'avenorapparel.lk',
      'www.avenorapparel.lk',
      '.avenorapparel.lk',
      'avenorfe-727633019198.us-east1.run.app'
    ]
  },
  preview: {
    host: '0.0.0.0',
    port: 8080,
    allowedHosts: [
      'avenorapparel.lk',
      'www.avenorapparel.lk',
      '.avenorapparel.lk',
      'avenorfe-727633019198.us-east1.run.app'
    ]
  }
})
