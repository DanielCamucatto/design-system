// Consumes the packages exactly as an app installed from npm would: built JS, types and CSS.
import '@danielcamucatto/tokens/tokens.css';
import '@danielcamucatto/react/styles.css';
import './app.css';
import { ToastProvider } from '@danielcamucatto/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
