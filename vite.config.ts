import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('src/data/appropriateness/normalized/acrClinicalIndex.json')) {
            return 'acr-clinical-index';
          }
          if (id.includes('src/data/appropriateness/')) {
            return 'acr-logic';
          }
          if (id.includes('src/data/reporting/') || id.includes('reportingWorkflowSchemas')) {
            return 'reporting-schemas';
          }
          if (id.includes('ReportGenerator')) {
            return 'reporting-generators';
          }
          if (id.includes('src/i18n/clinicalFrench')) {
            return 'i18n-french';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'node',
    globals: true,
  },
});
