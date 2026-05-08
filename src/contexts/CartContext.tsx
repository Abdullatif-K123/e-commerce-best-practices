import React, { createContext, useState, useContext } from 'react'

interface CartContextType {
  cartCount: number
  setCartCount: (quantity: number) => void
  quantities: { [productId: number]: number }
  setQuantity: (productId: number, quantity: number) => void
}

const CartContext = createContext<CartContextType>({} as CartContextType)

export const useCart = (): CartContextType => {
  const context = useContext(CartContext)
 
  return context
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartCount, setCartCount] = useState(0)
  const [quantities, setQuantities] = useState<{ [productId: number]: number }>({})

  const handleSetCartCount = (quantity: number) => {
    setCartCount(prev => {
      const newCount = prev + quantity
      return newCount
    })
  }

  const handleSetQuantity = (productId: number, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: quantity
    }))
  }

  const value: CartContextType = {
    cartCount,
    setCartCount: handleSetCartCount,
    quantities,
    setQuantity: handleSetQuantity
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
