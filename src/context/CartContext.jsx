import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  addProduct,
  changeQuantity,
  getCartTotal,
  getItemCount,
  removeProduct,
} from '../utils/cart'

const STORAGE_KEY = 'shopnest-cart-v1'
const CartContext = createContext(null)

function readStoredItems() {
  try {
    const storedItems = window.localStorage.getItem(STORAGE_KEY)
    return storedItems ? JSON.parse(storedItems) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredItems)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      items,
      itemCount: getItemCount(items),
      cartTotal: getCartTotal(items),
      addToCart: (product, quantity = 1) => {
        setItems((currentItems) => addProduct(currentItems, product, quantity))
      },
      increaseQuantity: (productId) => {
        setItems((currentItems) => changeQuantity(currentItems, productId, 1))
      },
      decreaseQuantity: (productId) => {
        setItems((currentItems) => changeQuantity(currentItems, productId, -1))
      },
      removeFromCart: (productId) => {
        setItems((currentItems) => removeProduct(currentItems, productId))
      },
    }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}
