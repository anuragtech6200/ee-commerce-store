import { Link } from 'react-router-dom'
import QuantityControl from '../components/QuantityControl'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/currency'

function CartPage() {
  const { cartItems, subtotal, total, removeFromCart, updateQuantity } = useCart()

  if (cartItems.length === 0) {
    return (
      <section className="glass-panel mx-auto mt-12 max-w-2xl rounded-2xl p-10 text-center">
        <h1 className="text-2xl font-bold text-white">Your cart is empty</h1>
        <p className="mt-2 text-sm text-slate-300">Add products to your cart and they will appear here.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Continue Shopping
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="mb-7 text-3xl font-black tracking-tight text-white">Shopping Cart</h1>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <article
              key={item.id}
              className="glass-panel flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
            >
              <div className="h-28 w-full rounded-xl bg-slate-900/80 p-3 sm:w-28">
                <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
              </div>

              <div className="flex-1 space-y-2">
                <h2 className="line-clamp-2 text-sm font-semibold text-slate-100">{item.title}</h2>
                <p className="text-sm text-cyan-300">{formatPrice(item.price)}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <QuantityControl
                    quantity={item.quantity}
                    onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                    onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-medium text-rose-300 transition hover:text-rose-200"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <p className="text-base font-bold text-slate-100">
                {formatPrice(item.price * item.quantity)}
              </p>
            </article>
          ))}
        </div>

        <aside className="glass-panel h-fit rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white">Order Summary</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between text-slate-300">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>Total</span>
              <span className="text-base font-bold text-cyan-300">{formatPrice(total)}</span>
            </div>
          </div>

          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </section>
  )
}

export default CartPage
