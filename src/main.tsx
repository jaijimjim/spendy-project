import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-sans-thai/thai-400.css';
import '@fontsource/ibm-plex-sans-thai/thai-500.css';
import '@fontsource/ibm-plex-sans-thai/thai-600.css';
import '@fontsource/ibm-plex-sans-thai/thai-700.css';
import '@fontsource/ibm-plex-sans-thai/latin-400.css';
import '@fontsource/ibm-plex-sans-thai/latin-500.css';
import '@fontsource/ibm-plex-sans-thai/latin-600.css';
import '@fontsource/ibm-plex-sans-thai/latin-700.css';
import './styles/global.css';
import { detectLanguage, initI18n } from './i18n';
import { listenForOtherTabs, useAppStore } from './store/appStore';
import { useBillStore } from './store/billStore';
import { App } from './app/App';
import { syncTheme } from './app/theme';

// Load persisted data first so the saved language wins over the browser language (OMX-024 AC3).
useAppStore.getState().init(detectLanguage());
initI18n(useAppStore.getState().settings.language);
listenForOtherTabs();
// After the app data: bills share its storage and banners (OMX-086).
useBillStore.getState().init();
// Before the first render, so a forced theme never flashes the device one (OMX-062 AC3).
syncTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
