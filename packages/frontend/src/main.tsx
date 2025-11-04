import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import Demo from './demo.tsx';

const root = createRoot(document.getElementById('root')!)

function renderApp() {
  const route = window.location.hash.substring(1);
  if (route === '/demo') {
    root.render(
      <StrictMode>
        <Demo />
      </StrictMode>
    );
  } else {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
}

window.addEventListener('hashchange', renderApp);
renderApp();