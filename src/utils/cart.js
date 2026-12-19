export function addProduct(items, product, quantity = 1) {
  const existingItem = items.find((item) => item.product.id === product.id)

  if (existingItem) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item,
    )
  }

  return [...items, { product, quantity }]
}

export function changeQuantity(items, productId, delta) {
  return items
    .map((item) =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item,
    )
    .filter((item) => item.quantity > 0)
}

export function removeProduct(items, productId) {
  return items.filter((item) => item.product.id !== productId)
}

export function getItemCount(items) {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function getCartTotal(items) {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0)
}
