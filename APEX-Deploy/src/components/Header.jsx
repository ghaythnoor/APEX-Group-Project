import { useState } from "react";

function Header({ page, user, onNavigate, onLogout, cartCount, savedCount, subtotal, onSearch }) {
  const [search, setSearch] = useState("");
  const links = [["Home", "home"], ["All Products", "all-products"], ["Categories", "categories"], ["Gaming PCs", "gaming-pcs"], ["Gaming Accessories", "gaming-accessories"], ["About Us", "about-us"], ["Contact Us", "contact-us"]];
  return (
    <header className="bg-white shadow-sm">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-4">
        <button className="text-3xl font-black text-primary" onClick={() => onNavigate("home")}>APEX</button>
        <form className="flex w-full sm:w-auto flex-1 min-w-0 max-w-md gap-2" onSubmit={event => { event.preventDefault(); onSearch(search); }}>
          <input className="input-base min-w-0" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search gaming gear" aria-label="Search gaming gear" />
          <button className="primary-btn">Search</button>
        </form>
        <div className="flex flex-wrap gap-2 text-sm items-center">
          <button className="secondary-btn" onClick={() => onNavigate("wishlist")}>Wishlist ({savedCount})</button>
          <button className="secondary-btn" onClick={() => onNavigate("shopping-cart")}>Cart ({cartCount}) · ${subtotal.toFixed(2)}</button>
          <button className="secondary-btn" onClick={() => onNavigate("my-orders")}>My Orders</button>
          {user ? <><button className="secondary-btn" onClick={() => onNavigate("my-profile")}>My Profile</button><button className="primary-btn" onClick={onLogout}>Sign out</button></> : <><button className="primary-btn" onClick={() => onNavigate("login")}>Sign in</button><button className="secondary-btn" onClick={() => onNavigate("register")}>Register</button></>}
        </div>
      </div>
      <nav className="border-t border-surface-container-high container-page flex flex-wrap gap-2 py-3 text-sm font-semibold">
        {links.map(([label, path]) => <button key={path} className={page === path ? "nav-active" : "nav-link"} onClick={() => onNavigate(path)}>{label}</button>)}
      </nav>
    </header>
  );
}

export default Header;
