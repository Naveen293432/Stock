import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// WalletConnect v1-based SDKs may reference Node's global in browser contexts.
if (typeof (globalThis as { global?: typeof globalThis }).global === 'undefined') {
  (globalThis as { global?: typeof globalThis }).global = globalThis;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
