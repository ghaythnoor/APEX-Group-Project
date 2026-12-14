import { formatPrice } from "../utils/formatPrice.js";
export default function ProductCard({ item, busy, onRemove, onAddToCart, onNotify, onSpecs }) {

  return (
    <div className="wishlist-card group flex flex-col bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        <span className={item.tagClass}>
          <span className={item.tagIconClass}>{item.tagIcon}</span>
          {item.tag}
        </span>
      </div>
      <button className="remove-item-btn absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur text-outline hover:text-error hover:bg-error-container flex items-center justify-center transition-all shadow-sm" title="Remove from Wishlist" onClick={() => onRemove(item.id)} disabled={busy}>
        <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      <div className="w-full h-64 bg-surface-container-low flex items-center justify-center relative p-6 overflow-hidden">
        <img className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" src={item.image} alt={item.name} onError={event => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} />
      </div>
      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-bold">{item.category}</span>
            <span className="font-label-sm text-label-sm text-outline">{item.sku}</span>
          </div>
          <h2 className="font-title-md text-title-md text-on-surface font-bold leading-tight group-hover:text-primary transition-colors">{item.name}</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">{item.description}</p>
          <div className="flex items-center gap-2 pt-1">
            <div className="flex items-center text-primary text-[16px]">{(item.stars || []).map((star, index) => <span key={index} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>{star}</span>)}</div>
            <span className="font-label-md text-label-md text-on-surface font-bold">{item.rating}</span>
            <span className="font-body-sm text-body-sm text-outline">{item.reviews}</span>
          </div>
        </div>
        <div className="space-y-4 pt-3 bg-surface-container-low/50 rounded-lg p-3.5">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-headline-sm text-headline-sm text-on-surface font-bold">{formatPrice(item.price)}</span>
              {item.oldPrice && <span className="font-body-sm text-body-sm text-outline line-through">{item.oldPrice}</span>}
            </div>
            <span className={item.stockClass}>
              <span className={item.dotClass} />
              {item.stockLabel}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className={item.inStock ? "add-cart-btn flex-1 py-2.5 px-4 bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all" : "flex-1 py-2.5 px-4 bg-surface-container-highest text-on-surface font-label-md text-label-md rounded-lg flex items-center justify-center gap-2"} onClick={() => item.inStock ? onAddToCart(item) : onNotify(item)} disabled={busy}>
              <span className="material-symbols-outlined text-[18px]">{item.inStock ? "shopping_bag" : "notifications_active"}</span>
              <span>{item.inStock ? "Add to Cart" : "Pre-Order / Notify Me"}</span>
            </button>
            <button className="px-3 py-2.5 bg-surface-container-highest hover:bg-surface-variant text-on-surface-variant rounded-lg transition-colors" title="Quick Spec Sheet" onClick={() => onSpecs(item)}>
              <span className="material-symbols-outlined text-[18px]">wysiwyg</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
