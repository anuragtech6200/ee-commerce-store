import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/currency'

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="glass-panel group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
      <Link to={`/product/${product.id}`} className="block p-5">
        <div className="flex h-52 items-center justify-center rounded-xl bg-slate-900/80 p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.05]"
          />
        </div>

        <div className="mt-4 space-y-2">
          <span className="inline-block rounded-md bg-violet-500/15 px-2 py-1 text-xs font-medium capitalize text-violet-200">
            {product.category}
          </span>
          <h3 className="line-clamp-2 min-h-12 text-sm font-semibold text-slate-100">
            {product.title}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold text-cyan-300">{formatPrice(product.price)}</p>
            <p className="text-sm text-amber-300">{product.rating?.rate ?? 0} ?</p>
          </div>
        </div>
      </Link>

      <div className="p-5 pt-0">
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="w-full rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
