import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router';
import App from './App';
import './assets/theme/fonts.css'
import reportWebVitals from './reportWebVitals';
import  {MaterialUIControllerProvider} from "./contexts"
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  
  <BrowserRouter>
    <MaterialUIControllerProvider>
        <App />
    </MaterialUIControllerProvider>
  </BrowserRouter>
);


reportWebVitals();
