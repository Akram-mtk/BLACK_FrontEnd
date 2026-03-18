import { create } from "zustand"
import type { Product } from "../types/product"

type CartStore = {
  items: Product[]
  addItem: (product: Product) => void
}

export const useCart = create<CartStore>((set) => ({
  items: [],

  addItem: (product) =>
    set((state) => ({
      items: [...state.items, product]
    }))
}))