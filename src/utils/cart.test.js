import { describe, expect, it } from 'vitest'
import {
  addProduct,
  changeQuantity,
  getCartTotal,
  getItemCount,
  removeProduct,
} from './cart'

const mug = { id: 1, title: 'Mug', price: 12 }
const notebook = { id: 2, title: 'Notebook', price: 8.5 }

describe('cart utilities', () => {
  it('adds a product and merges a repeat product into its quantity', () => {
    const withMug = addProduct([], mug)
    const withTwoMugs = addProduct(withMug, mug)

    expect(withTwoMugs).toEqual([{ product: mug, quantity: 2 }])
  })

  it('changes quantity and removes items when quantity reaches zero', () => {
    const items = [{ product: mug, quantity: 1 }, { product: notebook, quantity: 2 }]

    expect(changeQuantity(items, mug.id, -1)).toEqual([{ product: notebook, quantity: 2 }])
    expect(changeQuantity(items, notebook.id, 1)[1].quantity).toBe(3)
  })

  it('removes a product by id', () => {
    const items = [{ product: mug, quantity: 1 }, { product: notebook, quantity: 2 }]
    expect(removeProduct(items, mug.id)).toEqual([{ product: notebook, quantity: 2 }])
  })

  it('calculates count and grand total from quantities', () => {
    const items = [{ product: mug, quantity: 2 }, { product: notebook, quantity: 1 }]
    expect(getItemCount(items)).toBe(3)
    expect(getCartTotal(items)).toBe(32.5)
  })
})
