function Header({ page, user, onNavigate, onLogout, cartCount, savedCount, subtotal, onSearch }) {
  const links = [["Shopping Cart", "shopping-cart"], ["Checkout", "checkout"], ["My Orders", "my-orders"]];
  return (
    <header className="bg-white shadow-sm">
      <div className="bg-on-surface text-white text-xs text-center p-2">Classroom demo — use fictional account, shipping and contact details only. No real payments.</div>
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-4">
        <button className="text-3xl font-black text-primary" onClick={() => onNavigate("shopping-cart")}>APEX</button>
        <div className="flex flex-wrap gap-2 text-sm items-center">
          <button className="secondary-btn" onClick={() => onNavigate("wishlist")}>Wishlist ({savedCount})</button>
          <button className="secondary-btn" onClick={() => onNavigate("shopping-cart")}>Cart ({cartCount}) · ${subtotal.toFixed(2)}</button>
          <button className="secondary-btn" onClick={() => onNavigate("my-orders")}>My Orders</button>
          {user ? <><span className="text-sm">{user.name}</span><button className="primary-btn" onClick={onLogout}>Sign out</button></> : <><button className="primary-btn" onClick={() => onNavigate("login")}>Sign in</button></>}
        </div>
      </div>
      <nav className="border-t border-surface-container-high container-page flex flex-wrap gap-2 py-3 text-sm font-semibold">
        {links.map(([label, path]) => <button key={path} className={page === path ? "nav-active" : "nav-link"} onClick={() => onNavigate(path)}>{label}</button>)}
      </nav>
    </header>
  );
}

export default Header;
