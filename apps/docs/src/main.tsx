import React from 'react';
import ReactDOM from 'react-dom/client';
import '@exora-ui/tokens/css';
import '@exora-ui/react/css';
import './styles.css';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
