import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from "react-router";
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import './index.css'
import { MantineProvider } from '@mantine/core';
import { CounterProvider } from './context/CounterContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <MantineProvider>
      <CounterProvider>
        <AuthProvider>
       <App />
       </AuthProvider>
       </CounterProvider>
       </MantineProvider>
    </BrowserRouter>

   
  </StrictMode>,
)

