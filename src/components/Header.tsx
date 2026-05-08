import React from 'react'
import Navbar from './Navbar'

// Define props interface for Header
interface HeaderProps {
  cartCount: number
}

// Header component - demonstrates prop drilling
// This component receives cartCount prop but doesn't use it directly
// It only passes it down to Navbar - this is prop drilling!
// Notice how this component has to accept a prop it doesn't need just to pass it down
const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  return (
    <header>
      {/* PROP DRILLING: Passing cartCount down to Navbar */}
      <Navbar cartCount={cartCount} />
    </header>
  )
}

export default Header
