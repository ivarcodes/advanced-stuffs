import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { CountProvider } from './context/CountProvider.jsx'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter} from "react-router-dom";

  const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CountProvider>
      <QueryClientProvider client = {queryClient}>
        <BrowserRouter>
    <App />
</BrowserRouter>
      </QueryClientProvider>

    </CountProvider>
  </StrictMode>,
)
