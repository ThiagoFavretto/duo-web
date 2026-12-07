import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { GlobalStyle } from "./styles/GlobalStyle";
import { Toaster } from "./components/Toaster";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalStyle />
    <Toaster />
    <RouterProvider router={router} />
  </StrictMode>,
)
