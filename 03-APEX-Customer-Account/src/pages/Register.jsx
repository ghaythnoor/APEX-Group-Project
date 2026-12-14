import { useState } from "react";
import InputField from "../components/InputField.jsx";

function Register({ onRegister, onNavigate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Enter your name and phone number.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!terms) {
      setError("Please accept the terms.");
      return;
    }
    setLoading(true);
    try {
      await onRegister({ name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), password, tag: "", address: "", newsletter: false });
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 pb-12 items-start">
      <div className="space-y-4">
        <div className="bg-on-surface text-white rounded-xl p-8 sm:p-10">
          <p className="text-primary-fixed text-xs font-bold tracking-widest">INSTANT VIP TIER ACCESS</p>
          <h1 className="text-4xl font-bold mt-5">Create your APEX Account</h1>
          <p className="text-surface-container-high mt-4">Join PC builders, gamers and custom rig enthusiasts. Unlock member pricing and hardware rewards.</p>
        </div>
        <h2 className="text-xl font-bold pt-3">Immediate Membership Benefits</h2>
        <div className="bg-white rounded-lg p-5 shadow-sm"><h3 className="font-bold text-primary">10% Welcome Voucher</h3><p className="text-sm mt-1">Save on your first peripheral order.</p></div>
        <div className="bg-white rounded-lg p-5 shadow-sm"><h3 className="font-bold text-primary">Priority Hardware Drops</h3><p className="text-sm mt-1">Get access to new gaming products.</p></div>
        <div className="bg-white rounded-lg p-5 shadow-sm"><h3 className="font-bold text-primary">2-Year Express RMA Protection</h3><p className="text-sm mt-1">Support for APEX systems.</p></div>
      </div>
      <div className="bg-white rounded-xl shadow-lg border-t-4 border-primary-container p-7 sm:p-9">
        <h2 className="text-2xl font-bold mb-2">Account Credentials</h2>
        <p className="text-sm text-on-surface-variant mb-6">Use a fictional email and a password you do not use anywhere else.</p>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField label="Full Name" name="name" value={name} onChange={e => setName(e.target.value)} placeholder="Alex Rivera" icon="person" />
          <InputField label="Email Address" name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="alex.rivera@example.com" icon="mail" />
          <InputField label="Phone Number" name="phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 555 019 2834" icon="call" />
          <InputField label="Password" name="password" type="password" value={password} onChange={e => setPassword(e.target.value)} icon="lock" />
          <p className="text-xs text-on-surface-variant">Use at least 8 characters.</p>
          <InputField label="Confirm Password" name="confirm" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} icon="lock" />
          <label className="flex gap-2 items-start text-sm"><input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} className="accent-primary mt-1" /> I agree to the Terms of Service and Privacy Policy (demo).</label>
          {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
          <button type="submit" disabled={loading} className="primary-button">{loading ? "Creating account..." : "Create APEX Account"}</button>
        </form>
        <p className="mt-6 text-center text-sm">Already have an account? <button onClick={() => onNavigate("login")} className="text-primary font-bold">Sign In</button></p>
      </div>
    </div>
  );
}

export default Register;
