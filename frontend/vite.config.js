import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on all addresses
    port: 3000,
    strictPort: true, // Don't try other ports if 3000 is taken
    allowedHosts: 'all', // Allow all hosts to connect
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
})


// go to this https://dashboard.ngrok.com/get-started/your-authtoken   and copy your authtoken
// then run this command in terminal to start ngrok
// ngrok authtoken <your-authtoken>
// ngrok http 3000
// then update the allowedHosts array with your current tunnel URL