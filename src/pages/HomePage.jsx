import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import ErrorState from '../components/ErrorState'
import { useCart } from '../context/CartContext'
import { getProducts } from '../services/api'

function HomePage() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true)
        setError('')
        const productData = await getProducts()
        setProducts(productData)
      } catch (loadError) {
        setError(loadError.message || 'Failed to load products.')
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [])

  const handleAddToCart = (product) => {
    addToCart(product)
    toast.success('Added to cart')
  }

  if (isLoading) {
    return <Spinner label="Loading products..." />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  return (
    <section>
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Curated Product Catalog</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Discover premium essentials with smooth shopping flow, dynamic cart updates, and blazing-fast browsing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </section>
  )
}

export default HomePage
