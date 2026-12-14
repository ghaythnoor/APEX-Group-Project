import usePage from "./hooks/usePage.js";
import { Routes, Route, Navigate, useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Message from "./components/Message.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Categories from "./pages/Categories.jsx";
import GamingPCs from "./pages/GamingPCs.jsx";
import GamingAccessories from "./pages/GamingAccessories.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import ShoppingCart from "./pages/ShoppingCart.jsx";
import Checkout from "./pages/Checkout.jsx";
import MyOrders from "./pages/MyOrders.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import useAuth from "./hooks/useAuth.js";
import useCart from "./hooks/useCart.js";
import useProducts from "./hooks/useProducts.js";
import useWishlist from "./hooks/useWishlist.js";

function App() {
  const auth = useAuth();
  const cart = useCart();
  const { products, categories, loading, error } = useProducts();
  const wishlist = useWishlist(auth.user, products);
  const [page, setPage] = usePage();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [params] = useSearchParams();
  const go = useNavigate();
  const [message, setMessage] = useState("");
  const [returnPage, setReturnPage] = useState("my-profile");
  const [returnProductId, setReturnProductId] = useState(null);
  const [newOrder, setNewOrder] = useState(null);

  function navigate(nextPage, nextCategory = "All") {
    const aliases = { Home: "home", "All Products": "all-products", Categories: "categories", cart: "shopping-cart", orders: "my-orders" };
    nextPage = aliases[nextPage] || nextPage;
    if (["my-profile", "checkout", "my-orders", "wishlist"].includes(nextPage) && !auth.user) {
      setReturnPage(nextPage);
      setPage("login");
      setMessage("Please sign in first.");
    } else {
      setPage(nextPage);
      setMessage("");
      if (nextPage === "all-products") {
        setCategory(nextCategory);
        setSearch("");
      }
    }
    window.scrollTo(0, 0);
  }

  function viewDetails(product) {
    go("/product-details?id=" + product.id);
    setMessage("");
    window.scrollTo(0, 0);
  }

  function addToCart(product) {
    cart.addToCart(product);
    setMessage(product.name + " added to cart.");
  }

  async function toggleWishlist(productId) {
    if (!auth.user) {
      setReturnPage(page);
      setReturnProductId(params.get("id"));
      setPage("login");
      setMessage("Please sign in to save products.");
      window.scrollTo(0, 0);
      return;
    }
    try {
      if (await wishlist.toggleWishlist(productId)) setMessage("Wishlist updated.");
    } catch {
      setMessage("Could not update wishlist.");
    }
  }

  async function handleLogin(email, password) {
    await auth.login(email, password);
    if (returnPage === "product-details" && returnProductId) go("/product-details?id=" + returnProductId);
    else setPage(returnPage);
    setReturnProductId(null);
    setReturnPage("my-profile");
    setMessage("Signed in successfully.");
  }

  async function handleRegister(details) {
    await auth.register(details);
    if (returnPage === "product-details" && returnProductId) go("/product-details?id=" + returnProductId);
    else setPage(returnPage);
    setReturnProductId(null);
    setReturnPage("my-profile");
    setMessage("Account created successfully.");
  }

  function logout() {
    auth.logout();
    cart.clearCart();
    setNewOrder(null);
    setReturnPage("my-profile");
    setPage("home");
    setMessage("Signed out.");
  }

  function orderPlaced(order) {
    cart.clearCart();
    setNewOrder(order);
    navigate("my-orders");
  }

  function searchProducts(value) {
    setCategory("All");
    setSearch(value);
    setPage("all-products");
  }

  const product = products.find(item => String(item.id) === params.get("id")) || products[0];
  const related = products.filter(item => product && item.id !== product.id).slice(0, 3);
  const cardProps = { onViewDetails: viewDetails, onToggleWishlist: toggleWishlist, hasWishlisted: wishlist.hasProduct };
  const productProps = { ...cardProps, products, onAddToCart: addToCart };
  const catalogPage = ["home", "all-products", "categories", "gaming-pcs", "gaming-accessories", "product-details", "wishlist"].includes(page);
  const content = catalogPage && loading ? <p className="p-8 text-center">Loading products...</p> : catalogPage && error ? <Message text={error} type="error" /> : (
    <Routes>
      <Route path="/" element={<Home products={products} categories={categories} navigate={navigate} onAdd={addToCart} {...cardProps} />} />
      <Route path="/products" element={<Products products={products} categories={categories} category={category} setCategory={setCategory} search={search} setSearch={setSearch} onAdd={addToCart} {...cardProps} />} />
      <Route path="/categories" element={<Categories categories={categories} navigate={navigate} />} />
      <Route path="/gaming-pcs" element={<GamingPCs {...productProps} />} />
      <Route path="/gaming-accessories" element={<GamingAccessories {...productProps} />} />
      <Route path="/product-details" element={<ProductDetails product={product} relatedProducts={related} {...productProps} />} />
      <Route path="/login" element={auth.user ? <Navigate to="/my-profile" replace /> : <Login onLogin={handleLogin} onNavigate={navigate} />} />
      <Route path="/register" element={auth.user ? <Navigate to="/my-profile" replace /> : <Register onRegister={handleRegister} onNavigate={navigate} />} />
      <Route path="/my-profile" element={auth.user ? <MyProfile key={auth.user.id} user={auth.user} onSave={auth.saveProfile} onLogout={logout} /> : <Navigate to="/login" replace />} />
      <Route path="/shopping-cart" element={<ShoppingCart cart={cart} onNavigate={navigate} />} />
      <Route path="/checkout" element={auth.user ? <Checkout user={auth.user} cart={cart} onNavigate={navigate} onOrderPlaced={orderPlaced} /> : <Navigate to="/login" replace />} />
      <Route path="/my-orders" element={auth.user ? <MyOrders user={auth.user} newOrder={newOrder} onNavigate={navigate} /> : <Navigate to="/login" replace />} />
      <Route path="/wishlist" element={auth.user ? <Wishlist isLoggedIn={Boolean(auth.user)} onLogin={() => navigate("login")} wishlist={wishlist} onNavigate={navigate} onAddToCart={addToCart} search="" recommendations={products.filter(item => !wishlist.hasProduct(item.id)).slice(0, 3)} onViewDetails={viewDetails} onUnavailable={() => navigate("all-products")} /> : <Navigate to="/login" replace />} />
      <Route path="/about-us" element={<AboutUs onContact={() => navigate("contact-us")} onUnavailable={() => navigate("home")} />} />
      <Route path="/contact-us" element={<ContactUs onUnavailable={() => setMessage("This support option is not available in the demo.")} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  const wide = ["home", "all-products", "categories", "wishlist", "about-us", "contact-us"].includes(page);
  return (
    <>
      <Header page={page} user={auth.user} onNavigate={navigate} onLogout={logout} cartCount={cart.count} savedCount={wishlist.items.length} subtotal={cart.subtotal} onSearch={searchProducts} />
      {message && <div role="status" className="container-page py-3"><Message text={message} /></div>}
      <div className={wide ? "min-h-[65vh]" : "container-page min-h-[65vh] py-8"}>{content}</div>
      <Footer onNavigate={navigate} />
    </>
  );
}

export default App;
