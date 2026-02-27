import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { itemCount } = useCart()

  const navItemClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-cyan-500/15 text-cyan-300'
        : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/60 bg-slate-950/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-lg font-extrabold tracking-tight text-transparent"
        >
          ANURAGSTORE
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navItemClass}>
            Home
          </NavLink>
          <NavLink to="/cart" className={navItemClass}>
            <span className="flex items-center gap-2">
              Cart
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-500 px-1.5 text-xs font-bold text-slate-950">
                {itemCount}
              </span>
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
