import { useState } from "react";
import Icon from "./Icon.jsx";

export default function InputField({ label, name, type = "text", value, onChange, placeholder, icon, required = true }) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === "password" && showPassword ? "text" : type;
  return <div className="space-y-1.5">
    <label htmlFor={name} className="block text-sm font-semibold">{label}</label>
    <div className="flex items-center gap-3 bg-surface-container-low rounded-lg px-3 focus-within:ring-2 focus-within:ring-primary-container">
      {icon && <span className="text-outline"><Icon name={icon} /></span>}
      <input id={name} name={name} type={inputType} value={value} onChange={onChange} placeholder={placeholder} required={required} className="w-full min-w-0 bg-transparent py-3 text-sm outline-none placeholder:text-outline" />
      {type === "password" && <button type="button" className="text-outline" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}><Icon name={showPassword ? "visibility_off" : "visibility"} /></button>}
    </div>
  </div>;
}
