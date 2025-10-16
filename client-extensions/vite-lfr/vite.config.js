/**
 * SPDX-FileCopyrightText: (c) 2000 Liferay, Inc. https://liferay.com
 * SPDX-License-Identifier: LGPL-2.1-or-later OR LicenseRef-Liferay-DXP-EULA-2.0.0-2023-06
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
export default defineConfig({
  build: {
    outDir: 'build/vite',
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name][extname]',
        chunkFileNames: '[name]-[hash].js',
        entryFileNames: 'main.js',
      },
    },
  },
  experimental: {
    renderBuiltUrl(filename) {
      return `/o/liferay-sample-custom-element-6/${filename}`;
    },
  },
  plugins: [react()],
  server: {
    origin: 'http://localhost:5173',
  },
});
