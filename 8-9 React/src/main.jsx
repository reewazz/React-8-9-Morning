import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from "react-router";
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import './index.css'
import { MantineProvider } from '@mantine/core';




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <MantineProvider>
       <App />
       </MantineProvider>
    </BrowserRouter>

   
  </StrictMode>,
)

