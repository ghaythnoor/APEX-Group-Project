import { Routes, Route, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Message from "./components/Message.jsx";
import usePage from "./hooks/usePage.js";
import useAuth from "./hooks/useAuth.js";
import Wishlist from "./pages/Wishlist.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import DemoPanel from "./components/DemoPanel.jsx";
import useCart from "./hooks/useCart.js";
import useProducts from "./hooks/useProducts.js";
import useWishlist from "./hooks/useWishlist.js";

export default function App() {
  const auth = useAuth();
  const cart = useCart();
  const { products, categories, loading, error } = useProducts();
  const wishlist = useWishlist(auth.user, products);
  const [page, setPage] = usePage();
  const [params] = useSearchParams();
  const go = useNavigate();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [panel, setPanel] = useState("");
  const [selected, setSelected] = useState(null);
  const [newOrder, setNewOrder] = useState(null);
  const pages = ["wishlist", "about-us", "contact-us"];

  function unavailable() { setMessage("This option belongs to another section of the full APEX website."); }
  function navigate(nextPage, nextCategory = "All") {
    const aliases = { Home: "home", "All Products": "all-products", Categories: "categories", cart: "shopping-cart", orders: "my-orders" };
    nextPage = aliases[nextPage] || nextPage;
    setMessage("");
    setPanel("");
    if (pages.includes(nextPage)) {
      setPage(nextPage);
      if (nextPage === "all-products") { setCategory(nextCategory); setSearch(""); }
      if (["checkout", "my-orders", "wishlist"].includes(nextPage) && !auth.user) setPanel("login");
    } else if (nextPage === "login") setPanel("login");
    else if (nextPage === "shopping-cart") setPanel("cart");
    else if (nextPage === "wishlist") setPanel(auth.user ? "wishlist" : "login");
    else if (nextPage === "all-products") setPanel("browse");
    else unavailable();
    window.scrollTo(0, 0);
  }

  function viewDetails(product) {
    setMessage("");
    if (pages.includes("product-details")) go("/product-details?id=" + product.id);
    else { setSelected(product); setPanel("details"); }
    window.scrollTo(0, 0);
  }
  function addToCart(product) {
    cart.addToCart(product);
    setMessage(product.name + " added to cart.");
  }
  async function toggleWishlist(productId) {
    if (!auth.user) { setPanel("login"); setMessage("Please sign in to save products."); return; }
    try { if (await wishlist.toggleWishlist(productId)) setMessage("Wishlist updated."); }
    catch { setMessage("Could not update wishlist."); }
  }
  function logout() { auth.logout(); cart.clearCart(); setPanel(""); setNewOrder(null); setPage(pages[0]); setMessage("Signed out."); }
  function orderPlaced(order) { cart.clearCart(); setNewOrder(order); navigate("my-orders"); }
  function searchProducts(value) { setCategory("All"); setSearch(value); setPage("all-products"); }

  const product = products.find(item => String(item.id) === params.get("id")) || products[0];
  const related = products.filter(item => product && item.id !== product.id).slice(0, 3);
  const cardProps = { onViewDetails: viewDetails, onToggleWishlist: toggleWishlist, hasWishlisted: wishlist.hasProduct };
  const productProps = { ...cardProps, products, onAddToCart: addToCart };
  return <>
    <Header page={page} user={auth.user} onNavigate={navigate} onLogout={logout} cartCount={cart.count} savedCount={wishlist.items.length} subtotal={cart.subtotal} onSearch={searchProducts} />
    {message && <div role="status" className="container-page py-3"><Message text={message} /></div>}
    
    <DemoPanel panel={panel} close={() => setPanel("")} auth={auth} cart={cart} wishlist={wishlist} products={products} selected={selected} addToCart={addToCart} toggleWishlist={toggleWishlist} />
    <div className={true ? "min-h-[65vh]" : "container-page min-h-[65vh] py-8"}>
      {loading ? <p className="p-8 text-center">Loading products...</p> : error ? <Message text={error} type="error" /> : <Routes>
          <Route path="/wishlist" element={<Wishlist isLoggedIn={Boolean(auth.user)} onLogin={() => setPanel("login")} wishlist={wishlist} onNavigate={navigate} onAddToCart={addToCart} search="" recommendations={products.filter(item => !wishlist.hasProduct(item.id)).slice(0, 3)} onViewDetails={viewDetails} onUnavailable={unavailable} />} />
          <Route path="/about-us" element={<AboutUs onContact={() => navigate("contact-us")} onUnavailable={unavailable} />} />
          <Route path="/contact-us" element={<ContactUs onUnavailable={unavailable} />} />
          <Route path="*" element={<Navigate to="/wishlist" replace />} />
      </Routes>}
    </div>
    <Footer onNavigate={navigate} />
  </>;
}
