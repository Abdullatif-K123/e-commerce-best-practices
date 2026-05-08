import React, { useState } from 'react'
import Layout from './components/Layout'
import './App.css'

// App component - main application component
// Demonstrates "Prop Drilling" pattern with deeper component hierarchy
const App: React.FC = () => {
  // SHARED STATE: Cart count lives in the App component
  // This state must travel through multiple component layers to reach its destination
  const [cartCount, setCartCount] = useState(0)
  
  console.log('App: rendering with cartCount:', cartCount)

  // Function to update cart count - must be drilled down through component hierarchy
  // This demonstrates how prop drilling becomes complex in larger applications
  const handleAddToCart = (quantity: number = 1) => {
    console.log('App: handleAddToCart called, current cartCount:', cartCount, 'quantity:', quantity)
    setCartCount(prev => {
      const newCount = Math.max(0, prev + quantity) // Prevent negative cart count
      console.log('App: updating cart count from', prev, 'to', newCount)
      return newCount
    })
  }

  return (
    // PROP DRILLING: Both props must be passed to Layout even though it doesn't use them directly
    <Layout cartCount={cartCount} setCartCount={handleAddToCart} />
  )
}

export default App
