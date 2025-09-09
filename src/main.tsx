import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import ThemeProvider from './context/ThemeContext.tsx';
import TextProvider from './context/TextContext.tsx';
import { Provider } from 'react-redux';
import store from './app/store';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <TextProvider>
        <Provider store={store}>
          <App />
        </Provider>
      </TextProvider>
    </ThemeProvider>
  </StrictMode>
);
