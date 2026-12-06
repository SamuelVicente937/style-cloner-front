import type { Analysis } from '../types/analysis.types';

export const analysisFixture: Analysis = {
  url: 'https://example.com',
  palette: [
    { hex: '#1a1d24', role: 'text', variable: '--color-text' },
    { hex: '#ffffff', role: 'background', variable: '--color-background' },
    { hex: '#2f5bff', role: 'primary', variable: '--color-primary' },
  ],
  typography: {
    families: ['Inter', 'Georgia'],
    sizes: ['14px', '1.5rem'],
    weights: [400, 700],
  },
  spacing: ['8px', '16px'],
  radii: ['4px'],
  shadows: [],
  downloadUrl: '/api/download/3f2b8c1e-8d4a-4c7b-9e2f-1a2b3c4d5e6f',
};
