import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode disabled for react-beautiful-dnd compatibility in dev
  // <React.StrictMode>
  <App />
  // </React.StrictMode>,
);
