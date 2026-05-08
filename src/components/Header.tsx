import React from 'react'
import Navbar from './Navbar'

// Header component - demonstrates Context API solution
// This component NO LONGER receives props for cart functionality
// Context API eliminates the need for prop drilling through this component
// Previously this component was a "middleman" passing cartCount prop it didn't use
const Header: React.FC = () => {
  return (
    <header>
      {/* Navbar now gets cart data directly from Context, no props needed */}
      {/* Previously: <Navbar cartCount={cartCount} /> */}
      <Navbar />
    </header>
  )
}

export default Header
