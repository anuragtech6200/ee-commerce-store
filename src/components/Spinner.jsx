function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-slate-300">
      <div className="h-11 w-11 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />
      <p className="text-sm tracking-wide">{label}</p>
    </div>
  )
}

export default Spinner
