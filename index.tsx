import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { languageFromPath } from './seo';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const app = (
  <React.StrictMode>
    <App initialLanguage={languageFromPath(window.location.pathname)} />
  </React.StrictMode>
);

// The published pages already contain the HTML; `npm run dev` starts empty.
if (rootElement.firstElementChild) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
