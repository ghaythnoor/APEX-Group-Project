import ProductCard from "../components/ProductCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

function ProductDetails({ product, relatedProducts, onAddToCart, onViewDetails, onToggleWishlist, hasWishlisted }) {
  if (!product) {
    return <p className="text-sm text-on-surface-variant">Select a product first.</p>;
  }

  return (
    <div className="space-y-10">
      <section className="card overflow-hidden p-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <img src={product.image} onError={(event) => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} alt={product.name} className="h-80 w-full rounded-2xl object-contain bg-white p-4" />
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Product Page / Details</p>
            <h2 className="text-3xl font-extrabold text-on-surface">{product.name}</h2>
            <p className="mt-3 text-base text-on-surface-variant">{product.description}</p>
            <p className="mt-4 text-sm leading-7 text-on-surface-variant">{product.details}</p>
            <p className="mt-6 text-3xl font-bold text-primary-container">${product.price.toFixed(2)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="primary-btn" onClick={() => onAddToCart(product)}>Add to Cart</button>
              <button type="button" className="secondary-btn" onClick={() => onToggleWishlist(product.id)}>
                {hasWishlisted(product.id) ? "Remove from Wishlist" : "Save to Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Related Products" title="You may also like" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={hasWishlisted(item.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;
