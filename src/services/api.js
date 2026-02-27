const API_BASE_URL = 'https://fakestoreapi.com'

async function fetchFromApi(path) {
  const response = await fetch(`${API_BASE_URL}${path}`)

  if (!response.ok) {
    throw new Error('Unable to load data from Fake Store API.')
  }

  return response.json()
}

export function getProducts() {
  return fetchFromApi('/products')
}

export function getProductById(id) {
  return fetchFromApi(`/products/${id}`)
}
