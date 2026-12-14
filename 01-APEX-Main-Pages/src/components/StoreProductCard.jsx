export default function ProductCard({product, onAdd, onViewDetails, onToggleWishlist, hasWishlisted}) {
  const favorite = hasWishlisted(product.id);
  return <article className="bg-white rounded-lg p-4 shadow-sm flex flex-col gap-2">
    <div className="relative bg-slate-100 rounded"><img className="w-full h-44 object-contain bg-white rounded" src={product.image} onError={event => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} alt={product.name}/><button aria-label="Toggle favorite" onClick={() => onToggleWishlist(product.id)} className="absolute right-2 top-2 bg-white rounded-full w-8 h-8 text-[#9f1239]">{favorite?'♥':'♡'}</button></div>
    <div className="text-xs text-slate-500 uppercase">{product.category} · In stock</div><button className="font-bold text-left hover:underline" onClick={() => onViewDetails(product)}>{product.name}</button><p className="text-sm text-slate-500">{product.description}</p>
    <div className="flex flex-wrap gap-2 items-center justify-between mt-auto pt-3"><strong>${product.price.toFixed(2)}</strong><button onClick={() => onAdd(product)} className="bg-[#9f1239] text-white px-3 py-2 rounded text-sm">Add to Cart</button></div>
  </article>;
}
