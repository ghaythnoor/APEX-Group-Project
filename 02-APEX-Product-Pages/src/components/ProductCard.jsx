function ProductCard({ product, onAddToCart, onViewDetails, onToggleWishlist, isWishlisted = false }) {
  return (
    <article className="card overflow-hidden">
      <div className="relative h-56 bg-surface-container-low">
        <img src={product.image} onError={(event) => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} alt={product.name} className="h-full w-full object-contain bg-white p-4" />
        {onToggleWishlist ? (
          <button
            type="button"
            className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${isWishlisted ? "bg-primary text-white" : "bg-white/90 text-on-surface"}`}
            onClick={() => onToggleWishlist(product.id)}
          >
            {isWishlisted ? "Saved" : "Save"}
          </button>
        ) : null}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{product.category}</p>
          <h3 className="text-lg font-bold text-on-surface">{product.name}</h3>
          <p className="mt-1 text-sm text-on-surface-variant">{product.description}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-lg font-bold text-primary-container">${product.price.toFixed(2)}</span>
          <div className="flex gap-2">
            <button type="button" className="secondary-btn" onClick={() => onViewDetails(product)}>
              Details
            </button>
            <button type="button" className="primary-btn" onClick={() => onAddToCart(product)}>
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
