import { create } from "zustand"

interface CartStore {
  cartCount: number
  quantities: { [productId: number]: number }
  addToCart: (quantity: number) => void
  increaseQuantity: (productId: number) => void
  decreaseQuantity: (productId: number) => void
  setQuantity: (productId: number, quantity: number) => void
  resetCart: () => void
}

export const useCartStore = create<CartStore>((set, get) => ({
  cartCount: 0,
  quantities: {},

  addToCart: (quantity: number) =>
    set((state) => ({ cartCount: state.cartCount + quantity })),

  increaseQuantity: (productId: number) => {
    set((state) => ({
      quantities: {
        ...state.quantities,
        [productId]: (state.quantities[productId] || 0) + 1
      },
      cartCount: state.cartCount + 1
    }))
  },

  decreaseQuantity: (productId: number) => {
    const currentQuantity = get().quantities[productId] || 0
    if (currentQuantity > 0) {
      set((state) => ({
        quantities: {
          ...state.quantities,
          [productId]: currentQuantity - 1
        },
        cartCount: state.cartCount - 1
      }))
    }
  },

  setQuantity: (productId: number, quantity: number) => {
    const currentQuantity = get().quantities[productId] || 0
    const difference = quantity - currentQuantity
    
    set((state) => ({
      quantities: {
        ...state.quantities,
        [productId]: quantity
      },
      cartCount: state.cartCount + difference
    }))
  },

  resetCart: () => set({ cartCount: 0, quantities: {} })
}))
