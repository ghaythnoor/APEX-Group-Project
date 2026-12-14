import { useState } from "react";
import InputField from "../components/InputField.jsx";
import Icon from "../components/Icon.jsx";

function Login({ onLogin, onNavigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="max-w-xl mx-auto pb-12">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden border-t-4 border-primary-container">
        <div className="p-8 sm:p-12">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center gap-2 text-2xl font-bold mb-3">
              <span className="bg-surface-container p-2 rounded-lg text-primary"><Icon name="sports_esports" /></span> APEX
            </div>
            <p className="text-xs font-bold tracking-widest text-primary">GEAR UP. GAME ON.</p>
            <h1 className="text-4xl font-bold mt-5 mb-2">Welcome back</h1>
            <p className="text-sm text-on-surface-variant">Access your saved PC builds, order history and hardware rewards.</p>
          </div>
          <p className="text-xs text-on-surface-variant mb-4">Demo: alex.rivera@example.com / ApexDemo123!</p>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField label="Email Address" name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="alex.rivera@example.com" icon="mail" />
            <InputField label="Password" name="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" icon="lock" />
            {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
            <button className="primary-button" disabled={loading} type="submit">
              {loading ? "Signing in..." : "Sign In to APEX"}
            </button>
          </form>
        </div>
        <div className="bg-surface-container-low p-5 text-center text-sm">
          Don't have an APEX account yet? <button className="text-primary font-bold" onClick={() => onNavigate("register")}>Create an account</button>
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mt-8 text-sm text-on-surface-variant">
        <div className="bg-white rounded-lg p-4"><Icon name="person" /> Customer account</div>
        <div className="bg-white rounded-lg p-4"><Icon name="shield" /> 2-Year Warranty</div>
        <div className="bg-white rounded-lg p-4"><Icon name="headset_mic" /> Gamer Support</div>
      </div>
    </div>
  );
}

export default Login;
