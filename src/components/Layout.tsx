import React from 'react'
import Header from './Header'
import Pages from './Pages'

// Layout component - demonstrates Context API solution
// This component NO LONGER receives props for cart functionality
// Context API eliminates the need for prop drilling through this component
// Previously this component was a "middleman" passing props it didn't use
const Layout: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)' }}>
      {/* Header now gets cart data directly from Context, no props needed */}
      {/* Previously: <Header cartCount={cartCount} /> */}
      <Header />
      
      {/* Pages now gets setCartCount directly from Context, no props needed */}
      {/* Previously: <Pages setCartCount={setCartCount} /> */}
      <Pages />
    </div>
  )
}

export default Layout
