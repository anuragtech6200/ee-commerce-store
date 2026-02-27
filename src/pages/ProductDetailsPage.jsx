import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import ErrorState from '../components/ErrorState'
import Spinner from '../components/Spinner'
import { useCart } from '../context/CartContext'
import { getProductById } from '../services/api'
import { formatPrice } from '../utils/currency'

function ProductDetailsPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setIsLoading(true)
        setError('')
        const productData = await getProductById(id)
        setProduct(productData)
      } catch (loadError) {
        setError(loadError.message || 'Failed to load product details.')
      } finally {
        setIsLoading(false)
      }
    }

    loadProduct()
  }, [id])

  if (isLoading) {
    return <Spinner label="Loading product details..." />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  if (!product) {
    return <ErrorState message="Product not found." />
  }

  return (
    <section className="glass-panel rounded-2xl p-6 sm:p-8">
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="rounded-2xl bg-slate-900/80 p-8">
          <img src={product.image} alt={product.title} className="mx-auto h-80 w-full object-contain" />
        </div>

        <div className="space-y-4">
          <span className="inline-block rounded-md bg-violet-500/20 px-2.5 py-1 text-xs font-semibold capitalize text-violet-200">
            {product.category}
          </span>
          <h1 className="text-2xl font-black leading-tight text-white sm:text-3xl">{product.title}</h1>
          <div className="flex items-center gap-4 text-sm">
            <p className="text-amber-300">{product.rating?.rate ?? 0} ?</p>
            <p className="text-slate-400">{product.rating?.count ?? 0} reviews</p>
          </div>
          <p className="text-3xl font-black text-cyan-300">{formatPrice(product.price)}</p>
          <p className="leading-relaxed text-slate-300">{product.description}</p>

          <button
            type="button"
            onClick={() => {
              addToCart(product)
              toast.success('Added to cart')
            }}
            className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProductDetailsPage
