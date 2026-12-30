import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The preview serves the built files as they are, with a real 404. In development every address loads the application.
export default defineConfig(({ isPreview }) => ({ plugins: [react(), tailwindcss()], appType: isPreview ? 'mpa' : 'spa' }));
