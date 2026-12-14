import { useState } from "react";
import ProductCard from "../components/WishlistCard.jsx";
import { formatPrice } from "../utils/formatPrice.js";

export default function Wishlist({ isLoggedIn, onLogin, wishlist, onAddToCart, onUnavailable, search, recommendations, onViewDetails, onNavigate }) {
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [notice, setNotice] = useState("");
  const visibleItems = wishlist.items.filter(item => (!onlyInStock || item.inStock) && item.name.toLowerCase().includes(search.toLowerCase()));
  const total = visibleItems.reduce((sum, item) => sum + item.price, 0);

  async function handleRemove(id) {
    if (await wishlist.removeItem(id)) setNotice("Item removed from wishlist.");
  }
  async function handleClear() {
    if (await wishlist.removeItems(wishlist.items)) setNotice("Wishlist cleared.");
  }
  async function handleMoveAll() {
    const inStock = wishlist.items.filter(item => item.inStock);
    if (inStock.length === 0) { setNotice("No in-stock items to move."); return; }
    if (await wishlist.removeItems(inStock)) {
      inStock.forEach(onAddToCart);
      setNotice(`${inStock.length} items moved to the cart.`);
    }
  }
  async function handleShare() {
    try { await navigator.clipboard.writeText(window.location.href); setNotice("Demo wishlist page URL copied."); }
    catch { setNotice("Could not copy the link."); }
  }
  function handleNotify(item) { setNotice(`Demo notification requested for ${item.name}. No real notification will be sent.`); }
  function handleSpecs(item) { onViewDetails(item); }

  if (!isLoggedIn) return (
    <main className="max-w-7xl mx-auto w-full px-6 py-20 text-center">
      <h1 className="text-headline-lg">My Wishlist</h1>
      <p className="my-4">Sign in to view your saved hardware. This is a classroom demo.</p>
      <button className="bg-primary-container text-on-primary px-6 py-3 rounded-lg" onClick={onLogin}>Sign in to demo</button>
    </main>
  );
  return (
    <main className="w-full bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <div className={"fixed bottom-6 right-6 z-50 transform transition-all duration-300 flex items-center gap-3 bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded-lg shadow-xl font-label-md text-label-md" + (notice ? " translate-y-0 opacity-100" : " translate-y-24 opacity-0 pointer-events-none")} id="toastNotification" onClick={() => setNotice("")}>
          <span className="material-symbols-outlined text-[20px] text-secondary-fixed">check_circle</span>
          <span id="toastMessage">{notice}</span>
        </div>
        <div className="w-full bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <nav className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
              <a className="hover:text-primary transition-colors flex items-center gap-1" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                <span className="material-symbols-outlined text-[16px]">home</span>
                <span>Home</span>
              </a>
              <span className="material-symbols-outlined text-[14px] text-outline opacity-60">chevron_right</span>
              <a className="hover:text-primary transition-colors" href="#" onClick={event => { event.preventDefault(); onNavigate("my-profile"); }}>Customer Account</a>
              <span className="material-symbols-outlined text-[14px] text-outline opacity-60">chevron_right</span>
              <span className="text-on-surface font-bold">My Wishlist</span>
            </nav>
            <div className="flex items-center gap-3 font-label-sm text-label-sm text-on-surface-variant">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
              </span>
              <span>Demo account · Local Mock API</span>
              <span className="opacity-40">|</span>
              <span className="text-primary font-bold">Client ID #PX-88219</span>
            </div>
          </div>
        </div>
        <div className="w-full bg-surface-container-lowest shadow-sm">
          <div className="max-w-7xl mx-auto px-6 pt-6 pb-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full">
                  <span className="material-symbols-outlined text-[15px] text-primary">bookmark</span>
                  <span className="font-label-sm text-label-sm text-primary tracking-wider uppercase font-bold" id="savedItemsBadge">{`SAVED HARDWARE (${visibleItems.length} ITEMS)`}</span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">My Wishlist</h1>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Monitor inventory, track flash price drops, and move saved esports gear directly into your shopping cart with instant checkout priority.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-all" id="shareWishlistBtn" onClick={handleShare}>
                  <span className="material-symbols-outlined text-[18px]">share</span>
                  <span>Share Wishlist</span>
                </button>
                <button className="flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md shadow-md hover:shadow-lg transition-all" id="moveAllBtn" onClick={handleMoveAll} disabled={wishlist.loading || wishlist.items.length === 0}>
                  <span className="material-symbols-outlined text-[19px]">add_shopping_cart</span>
                  <span>Move All In-Stock to Cart</span>
                </button>
              </div>
            </div>
            <div className="mt-8 pt-6 flex flex-wrap items-center justify-between gap-4 bg-surface-container-low rounded-xl px-5 py-3.5">
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input className="sr-only peer" id="stockFilterToggle" type="checkbox" checked={onlyInStock} onChange={event => setOnlyInStock(event.target.checked)} />
                  <div className="w-10 h-5 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container relative" />
                  <span className="font-label-md text-label-md text-on-surface">Only show in-stock items</span>
                </label>
                <div className="h-4 w-px bg-outline-variant hidden sm:block" />
                <span className="hidden sm:inline-block font-body-sm text-body-sm text-on-surface-variant">
                  Current List Total:
                  <strong className="text-on-surface font-bold font-title-md text-body-md" id="currentListValue">{formatPrice(total)}</strong>
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                  <span>Sample inventory and prices</span>
                </div>
                <div className="h-4 w-px bg-outline-variant" />
                <button className="font-label-sm text-label-sm text-error hover:underline flex items-center gap-1" id="clearAllBtn" onClick={handleClear} disabled={wishlist.loading || wishlist.items.length === 0}>
                  <span className="material-symbols-outlined text-[15px]">delete_sweep</span>
                  <span>Clear list</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full py-10 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            {wishlist.loading && <p className="mb-4 text-on-surface-variant">Updating wishlist...</p>}
    {wishlist.error && <p role="alert" className="mb-4 text-error">{wishlist.error} <button className="underline" onClick={wishlist.loadWishlist}>Retry</button></p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="wishlistGrid">{visibleItems.map(item => <ProductCard key={item.id} item={item} busy={wishlist.loading} onRemove={handleRemove} onAddToCart={onAddToCart} onNotify={handleNotify} onSpecs={handleSpecs} />)}</div>
            {!wishlist.loading && !wishlist.error && visibleItems.length === 0 && (
    <div className="flex-col items-center justify-center text-center py-20 bg-surface-container-lowest rounded-2xl shadow-sm px-6 flex" id="emptyWishlistState">
      <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center text-outline mb-5">
        <span className="material-symbols-outlined text-[40px]">favorite_border</span>
      </div>
      <h3 className="font-headline-md text-headline-md text-on-surface font-bold mb-2">{onlyInStock && wishlist.items.length > 0 ? "No in-stock items" : "Your Wishlist is Empty"}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-6">You haven't saved any high-performance gaming hardware yet. Explore our verified rigs and esports gear to build your setup.</p>
      <a className="px-6 py-3 bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md rounded-lg transition-all shadow-md" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>Explore All Products</a>
    </div>
    )}
          </div>
        </div>
        <div className="w-full bg-surface-container-lowest shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-surface-container-low rounded-2xl p-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[26px]">price_check</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-title-md text-title-md text-on-surface font-bold">APEX Price Match Guarantee</span>
                    <span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold rounded">100% Protected</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Saved items automatically alert you when flash discounts, bundle credits, or competitive promo codes are applied.</p>
                </div>
              </div>
              <div className="shrink-0 w-full md:w-auto">
                <a className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-all" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  <span>Continue Shopping</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">SYNERGY COMPATIBLE</span>
                <h3 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">Recommended For Your Battlestation</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Precision accessories tailored to complement your saved components.</p>
              </div>
              <a className="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:underline self-start sm:self-auto" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>
                <span>View all recommended hardware</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendations.map(product => (
                <div key={product.id} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                  <img className="w-24 h-24 object-contain" src={product.image} alt={product.name} onError={event => { if (!event.currentTarget.src.endsWith("/unavailable.svg")) event.currentTarget.src = "/product-images/unavailable.svg"; }} />
                  <div>
                    <button className="font-bold text-left" onClick={() => onViewDetails(product)}>{product.name}</button>
                    <p>{formatPrice(product.price)}</p>
                    <button className="text-primary font-semibold" onClick={() => onAddToCart(product)}>Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
