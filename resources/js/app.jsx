import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';

const { locale, translations } = window.__CV__;

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <App initialLocale={locale} translations={translations} />
    </StrictMode>,
);
