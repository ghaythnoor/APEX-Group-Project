import { useState } from "react";
import InputField from "../components/InputField.jsx";

function MyProfile({ user, onSave, onLogout }) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [tag, setTag] = useState(user.tag);
  const [address, setAddress] = useState(user.address);
  const [newsletter, setNewsletter] = useState(user.newsletter);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSave(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Name and phone are required.");
      return;
    }
    setLoading(true);
    try {
      await onSave({ name: name.trim(), phone: phone.trim(), tag, address, newsletter });
      setMessage("Profile saved successfully.");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-on-surface text-white rounded-xl p-8 flex items-center gap-5 flex-wrap">
        <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center font-bold text-3xl">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <p className="text-sm text-primary-fixed">APEX Member</p>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-sm text-surface-container-high mt-1">Customer Account</p>
        </div>
      </div>
      <div className="grid lg:grid-cols-[240px_1fr] gap-6 items-start">
        <aside className="bg-white rounded-xl shadow-sm p-5 space-y-3">
          <h2 className="font-bold">Account Workspace</h2>
          <div className="bg-primary text-white rounded-lg px-4 py-3">My Profile</div>
          <p className="text-sm px-4 text-on-surface-variant">Personal information</p>
          <button onClick={onLogout} className="w-full text-left text-primary font-semibold px-4 py-2 border-t">Sign Out</button>
        </aside>
        <form onSubmit={handleSave} className="space-y-5">
          <section className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-5">Personal Details</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <InputField label="Full Name" name="name" value={name} onChange={e => setName(e.target.value)} icon="person" />
              <div><label htmlFor="email" className="block text-sm font-semibold mb-1.5">Email Address</label><input id="email" type="email" value={user.email} readOnly className="w-full bg-surface-container-low rounded-lg px-3 py-3 text-sm text-secondary" /></div>
              <InputField label="Phone Number" name="phone" value={phone} onChange={e => setPhone(e.target.value)} icon="call" />
              <InputField label="Gamer Tag" name="tag" value={tag} onChange={e => setTag(e.target.value)} required={false} icon="sports_esports" />
            </div>
          </section>
          <section className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Delivery Address</h2>
            <InputField label="Address" name="address" value={address} onChange={e => setAddress(e.target.value)} required={false} icon="location_on" />
          </section>
          <section className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Notifications</h2>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={newsletter} onChange={e => setNewsletter(e.target.checked)} className="accent-primary" /> Email me about new products and offers.</label>
          </section>
          {message && <p className="text-green-700 text-sm" role="status">{message}</p>}
          {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
          <button type="submit" disabled={loading} className="primary-button sm:w-auto">{loading ? "Saving..." : "Save Changes"}</button>
        </form>
      </div>
    </div>
  );
}

export default MyProfile;
