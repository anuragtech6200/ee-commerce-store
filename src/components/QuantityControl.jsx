function QuantityControl({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-slate-600">
      <button
        type="button"
        onClick={onDecrease}
        className="px-3 py-1.5 text-slate-300 transition hover:bg-slate-700"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="min-w-10 px-3 py-1.5 text-center text-sm font-medium text-slate-100">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        className="px-3 py-1.5 text-slate-300 transition hover:bg-slate-700"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}

export default QuantityControl
