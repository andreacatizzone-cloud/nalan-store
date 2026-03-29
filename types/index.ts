export type ProductColor = 'nero' | 'ciano' | 'magenta' | 'giallo' | 'tamburo'

export interface Product {
  id: string
  slug: string
  name: string
  brand: 'HP' | 'Brother'
  series: string
  modelCode: string
  color: ProductColor
  capacity: 'standard' | 'xl' | 'xxl'
  pages: number
  price: number
  oldPrice?: number
  asin: string
  image?: string
  inStock: boolean
  stockQty: number
  compatiblePrinters: string[]
  description: string
  badge?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartContextType {
  items: CartItem[]
  addItem: (product: Product, qty?: number) => void
  removeItem: (productId: string) => void
  updateQty: (productId: string, qty: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export interface CheckoutFormData {
  email: string
  firstName: string
  lastName: string
  company?: string
  vatNumber?: string
  address: string
  city: string
  zip: string
  country: string
  phone: string
  isB2B: boolean
  notes?: string
}
