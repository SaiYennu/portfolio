import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import MinimalistHeroDemo from './demo';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode><MinimalistHeroDemo /></StrictMode>,
);
