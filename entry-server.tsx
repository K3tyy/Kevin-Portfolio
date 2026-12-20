// Used only at build time, by scripts/prerender.mjs.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import type { Language } from './translations';

export { LANGUAGES, LANGUAGE_PATH, renderHead, renderRobots, renderSitemap } from './seo';

export const renderApp = (language: Language): string =>
  renderToString(
    <React.StrictMode>
      <App initialLanguage={language} />
    </React.StrictMode>,
  );
