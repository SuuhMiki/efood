import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRoutes from './routes/AppRoutes'
import GlobalStyle from './styles/GlobalStyle'
import { CartProvider } from './context/CartContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GlobalStyle />
    <CartProvider>
      <AppRoutes />
    </CartProvider>
  </React.StrictMode>
)
