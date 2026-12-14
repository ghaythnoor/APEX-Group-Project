import { useState } from "react";

export default function DemoPanel({ panel, close, auth, cart, wishlist, products, selected, addToCart, toggleWishlist }) {
  const [email, setEmail] = useState("alex.rivera@example.com");
  const [password, setPassword] = useState("ApexDemo123!");
  const [error, setError] = useState("");
  async function signIn(event) {
    event.preventDefault();
    setError("");
    try { await auth.login(email, password); close(); }
    catch (err) { setError(err.message); }
  }
  if (!panel) return null;
  return <section className="container-page py-4" aria-label="Demo controls">
    <div className="panel space-y-3">
      <div className="flex justify-between items-center gap-3"><h2 className="font-bold text-lg">{({login:"Sign in",cart:"Cart preview",wishlist:"Saved products",details:"Product preview",browse:"Choose products for your cart"})[panel]}</h2><button className="secondary-btn" onClick={close}>Close</button></div>
      {panel === "login" && <form onSubmit={signIn} className="space-y-3 max-w-md">
        {error && <p role="alert" className="text-error">{error}</p>}
        <label className="block">Email<input className="input-base" type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label className="block">Password<input className="input-base" type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        <button className="primary-btn" type="submit">Sign in</button>
      </form>}
      {panel === "cart" && <><p>{cart.count} items · ${cart.subtotal.toFixed(2)}</p>{cart.items.map(item => <div key={item.id} className="flex flex-wrap justify-between gap-2"><span>{item.name} × {item.quantity}</span><button className="secondary-btn" onClick={() => cart.removeItem(item.id)}>Remove</button></div>)}</>}
      {panel === "wishlist" && <>{wishlist.items.length === 0 && <p>No saved products.</p>}{wishlist.items.map(item => <div key={item.id} className="flex flex-wrap justify-between gap-2"><span>{item.name}</span><button className="secondary-btn" onClick={() => toggleWishlist(item.id)}>Remove</button></div>)}</>}
      {panel === "details" && selected && <div className="grid gap-4 sm:grid-cols-2"><img className="h-48 w-full object-contain" src={selected.image} alt={selected.name} onError={e => { if (!e.currentTarget.src.endsWith('/unavailable.svg')) e.currentTarget.src='/product-images/unavailable.svg'; }} /><div><h3 className="font-bold">{selected.name}</h3><p>{selected.description}</p><p>{selected.details}</p><p className="my-3 font-bold">${selected.price.toFixed(2)}</p><button className="primary-btn" onClick={() => addToCart(selected)}>Add to cart</button></div></div>}
      {panel === "browse" && products.map(item => <div key={item.id} className="flex flex-wrap items-center justify-between gap-2"><span>{item.name} · ${item.price.toFixed(2)}</span><button className="primary-btn" onClick={() => addToCart(item)}>Add</button></div>)}
    </div>
  </section>;
}
