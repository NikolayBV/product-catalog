import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import '@mantine/core/styles.css';
import { BrowserRouter } from 'react-router-dom';
import { createTheme, MantineProvider } from '@mantine/core';

const theme = createTheme({
    primaryColor: 'teal',
    defaultRadius: 'md',
    fontFamily: 'Inter, sans-serif',
    headings: {
        fontFamily: 'Inter, sans-serif',
        sizes: {
            h1: { fontSize: '2.5rem' },
            h2: { fontSize: '2rem' },
        },
    },
});


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
      <BrowserRouter>
          <MantineProvider theme={theme}>
              <App />
          </MantineProvider>
      </BrowserRouter>
  </React.StrictMode>
);