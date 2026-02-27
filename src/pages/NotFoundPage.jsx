import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="glass-panel mx-auto mt-12 max-w-xl rounded-2xl p-10 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-slate-400">404</p>
      <h1 className="mt-2 text-2xl font-bold text-white">Page not found</h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
      >
        Go Home
      </Link>
    </section>
  )
}

export default NotFoundPage
