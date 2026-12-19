const API_BASE_URL = 'https://fakestoreapi.com'

async function requestJson(path, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal })

  if (!response.ok) {
    throw new Error(`The store service returned ${response.status}.`)
  }

  return response.json()
}

export function getProducts(signal) {
  return requestJson('/products', signal)
}

export function getCategories(signal) {
  return requestJson('/products/categories', signal)
}

export function getProduct(id, signal) {
  return requestJson(`/products/${id}`, signal)
}
