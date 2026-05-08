import React from 'react'
import Layout from './components/Layout'
import Pages from './components/Pages'
import { CartProvider } from './contexts/CartContext'
import './App.css'

// App component - main application component
// Demonstrates "React Context API" solution to prop drilling problem
// Context API eliminates the need to pass props through multiple component layers
const App: React.FC = () => {
  // Cart state is now managed in CartContext instead of here
  // Previously: const [cartCount, setCartCount] = useState(0)
  // Previously: const handleAddToCart = (quantity: number = 1) => { ... }
  // 
  // Context API Benefits:
  // - No more prop drilling through 4+ component layers
  // - Components can directly access shared state
  // - Cleaner component interfaces
  // - Better scalability and maintainability
  
  return (
    // Wrap the entire application with CartProvider
    // This makes cart state available to ALL components without prop drilling
    <CartProvider>
      {/* Layout and Pages no longer need props for cart functionality */}
      {/* Previously: <Layout cartCount={cartCount} setCartCount={handleAddToCart} /> */}
      {/* Previously: <Pages setCartCount={handleAddToCart} /> */}
      <Layout />
      <Pages />
    </CartProvider>
  )
}

export default App
