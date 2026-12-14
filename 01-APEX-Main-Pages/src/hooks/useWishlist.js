import { useEffect, useState } from "react";
import { addWishlistItem, deleteWishlistItem, getWishlist } from "../api/storeApi.js";

function useWishlist(user, products) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const email = user ? user.email : "";

  async function loadWishlist() {
    if (!email) return;
    setLoading(true);
    setError("");
    try {
      setEntries(await getWishlist(email));
    } catch {
      setError("Could not load wishlist.");
    } finally { setLoading(false); }
  }

  useEffect(() => {
    setEntries([]);
    setError("");
    loadWishlist();
  }, [email]);

  const saved = entries.filter(entry => entry.userEmail === email);
  const items = products.filter(product => saved.some(entry => entry.productId === product.id)).map(product => ({
    ...product, inStock: true, sku: "SKU: " + product.id, stockLabel: "In stock", stockClass: "text-green-700 text-xs font-semibold", alt: product.name
  }));

  async function removeItem(productId) {
    const entry = saved.find(item => item.productId === productId);
    if (!entry || loading) return false;
    try {
      await deleteWishlistItem(entry.id);
      setEntries(previous => previous.filter(item => item.id !== entry.id));
      return true;
    } catch { setError("Could not remove product."); return false; }
  }

  async function removeItems(productsToRemove) {
    for (const product of productsToRemove) {
      if (!await removeItem(product.id)) return false;
    }
    return true;
  }

  function hasProduct(productId) {
    return saved.some(entry => entry.productId === productId);
  }

  async function toggleWishlist(productId) {
    if (!email || loading) return false;
    if (hasProduct(productId)) return removeItem(productId);
    const created = await addWishlistItem({ userEmail: email, productId });
    setEntries(previous => [...previous, created]);
    return true;
  }

  return { items, loading, error, loadWishlist, removeItem, removeItems, toggleWishlist, hasProduct };
}

export default useWishlist;
