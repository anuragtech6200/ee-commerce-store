function ErrorState({ message }) {
  return (
    <div className="glass-panel mx-auto max-w-xl rounded-2xl p-8 text-center">
      <p className="text-lg font-semibold text-rose-300">Something went wrong</p>
      <p className="mt-2 text-sm text-slate-300">{message}</p>
    </div>
  )
}

export default ErrorState
