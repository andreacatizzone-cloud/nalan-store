'use client'
import React, { createContext, useContext, useReducer, useEffect, useState } from 'react'
import { CartContextType, CartItem, Product } from '@/types'

type Action =
  | { type: 'ADD_ITEM'; product: Product; qty: number }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QTY'; productId: string; qty: number }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; items: CartItem[] }

function cartReducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'HYDRATE':
      return action.items
    case 'ADD_ITEM': {
      const existing = state.find((i) => i.product.id === action.product.id)
      if (existing) {
        return state.map((i) =>
          i.product.id === action.product.id
            ? { ...i, quantity: i.quantity + action.qty }
            : i
        )
      }
      return [...state, { product: action.product, quantity: action.qty }]
    }
    case 'REMOVE_ITEM':
      return state.filter((i) => i.product.id !== action.productId)
    case 'UPDATE_QTY':
      if (action.qty <= 0) return state.filter((i) => i.product.id !== action.productId)
      return state.map((i) =>
        i.product.id === action.productId ? { ...i, quantity: action.qty } : i
      )
    case 'CLEAR_CART':
      return []
    default:
      return state
  }
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, [])
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('nalan-cart')
      if (stored) dispatch({ type: 'HYDRATE', items: JSON.parse(stored) })
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem('nalan-cart', JSON.stringify(items))
  }, [items, hydrated])

  const addItem = (product: Product, qty = 1) => {
    dispatch({ type: 'ADD_ITEM', product, qty })
    setIsOpen(true)
  }
  const removeItem = (productId: string) => dispatch({ type: 'REMOVE_ITEM', productId })
  const updateQty = (productId: string, qty: number) =>
    dispatch({ type: 'UPDATE_QTY', productId, qty })
  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const totalItems = items.reduce((s, i) => s + i.quantity, 0)
  const totalPrice = items.reduce((s, i) => s + i.product.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQty, clearCart, totalItems, totalPrice, isOpen, setIsOpen }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
