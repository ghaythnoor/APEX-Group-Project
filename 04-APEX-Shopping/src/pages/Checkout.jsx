import { useState } from "react";
import InputField from "../components/InputField.jsx";
import OrderSummary from "../components/OrderSummary.jsx";
import Icon from "../components/Icon.jsx";
import { createOrder } from "../api/orderApi.js";

function Checkout({ user, cart, onNavigate, onOrderPlaced }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  const [address, setAddress] = useState(user.address || "");
  const [payment, setPayment] = useState("Pay on delivery");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!name.trim() || !address.trim() || !phone.trim()) {
      setError("Please complete the shipping information.");
      return;
    }
    if (cart.count === 0 || loading) return;
    setLoading(true);
    try {
      const order = await createOrder({
        userId: user.id,
        date: new Date().toISOString().slice(0, 10),
        items: cart.items,
        subtotal: cart.subtotal,
        shipping: cart.shipping,
        total: cart.total,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        payment,
        status: "Processing"
      });
      onOrderPlaced(order);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (cart.count === 0) {
    return <div className="panel text-center py-14"><h1 className="page-title">Your cart is empty</h1><button className="secondary-button mt-5" onClick={() => onNavigate("cart")}>Back to Cart</button></div>;
  }

  return (
    <>
      <div className="mb-7">
        <p className="eyebrow">FINAL STEP</p>
        <h1 className="page-title">Checkout</h1>
        <p className="text-on-surface-variant mt-2">Complete your order and get your gear ready to ship.</p>
      </div>
      <div className="flex flex-wrap gap-2 text-sm mb-6 font-semibold">
        <button onClick={() => onNavigate("cart")} className="nav-link">1. Shopping Cart</button><span className="self-center">/</span><span className="nav-active">2. Checkout</span><span className="self-center">/</span><span className="nav-link text-outline">3. My Orders</span>
      </div>
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          <section className="panel">
            <h2 className="text-xl font-bold mb-5"><Icon name="local_shipping" /> Shipping Information</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <InputField label="Full Name" name="shippingName" value={name} onChange={e => setName(e.target.value)} icon="person" />
              <InputField label="Email Address" name="shippingEmail" type="email" value={email} onChange={e => setEmail(e.target.value)} icon="mail" />
              <InputField label="Phone Number" name="shippingPhone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} icon="call" />
              <div className="sm:col-span-2"><InputField label="Delivery Address" name="shippingAddress" value={address} onChange={e => setAddress(e.target.value)} placeholder="Street, city, postal code, country" icon="location_on" /></div>
            </div>
          </section>
          <section className="panel">
            <h2 className="text-xl font-bold mb-4"><Icon name="payments" /> Payment Method</h2>
            <label className="payment-option"><input type="radio" name="payment" checked={payment === "Pay on delivery"} onChange={() => setPayment("Pay on delivery")} /> Pay on delivery (demo)</label>
            <label className="payment-option mt-3"><input type="radio" name="payment" checked={payment === "Demo card"} onChange={() => setPayment("Demo card")} /> Demo card payment</label>
            <p className="text-xs text-on-surface-variant mt-3">No card details are collected and no money is charged.</p>
          </section>
          <section className="panel">
            <h2 className="text-xl font-bold mb-4">Review Your Items</h2>
            {cart.items.map(item => <div key={item.id} className="flex justify-between gap-3 border-b border-surface-container py-3 text-sm"><span>{item.name} × {item.quantity}</span><span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span></div>)}
            <button type="button" onClick={() => onNavigate("cart")} className="mt-4 text-primary font-semibold text-sm">Edit shopping cart</button>
          </section>
        </div>
        <OrderSummary cart={cart}>
          {error && <p className="text-red-700 text-sm mb-3" role="alert">{error}</p>}
          <button type="submit" disabled={loading} className="primary-button">{loading ? "Placing order..." : "Place Order"}</button>
        </OrderSummary>
      </form>
    </>
  );
}

export default Checkout;
