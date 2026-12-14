
export default function ContactForm({ form, sending, success, error, ticket, attachment, handleChange, handleFile, handleSubmit, onUnavailable }) {

  return (
    <form className="flex flex-col gap-5" id="apexContactForm" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-on-surface flex items-center justify-between" htmlFor="fullName">
            <span>
              Full Name
              <span className="text-error">*</span>
            </span>
          </label>
          <input className="w-full bg-surface-container-low rounded-lg px-3.5 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none shadow-sm transition-all" id="fullName" placeholder="Your full name" required type="text" value={form.name} name="name" onChange={handleChange} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-on-surface" htmlFor="emailAddress">
            Email Address
            <span className="text-error">*</span>
          </label>
          <input className="w-full bg-surface-container-low rounded-lg px-3.5 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none shadow-sm transition-all" id="emailAddress" placeholder="name@example.com" required type="email" value={form.email} name="email" onChange={handleChange} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-on-surface flex items-center gap-1" htmlFor="phoneNumber">
            <span>Phone Number</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">(Optional)</span>
          </label>
          <div className="flex items-center bg-surface-container-low rounded-lg shadow-sm focus-within:bg-surface-container-lowest">
            <span className="px-3 py-2.5 font-label-md text-label-md text-on-surface-variant select-none">+1</span>
            <input className="w-full bg-transparent px-3 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none" id="phoneNumber" placeholder="(555) 019-2834" type="tel" name="phone" value={form.phone} onChange={handleChange} />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-on-surface" htmlFor="inquiryCategory">
            Inquiry Category
            <span className="text-error">*</span>
          </label>
          <div className="relative">
            <select className="appearance-none w-full bg-surface-container-low rounded-lg pl-3.5 pr-10 py-2.5 font-body-sm text-body-sm text-on-surface focus:bg-surface-container-lowest focus:outline-none shadow-sm cursor-pointer transition-all" id="inquiryCategory" required name="category" value={form.category} onChange={handleChange}>
              <option disabled value="">Select category...</option>
              <option value="custom-rig">Custom Rig Build Consultation</option>
              <option value="order-status">Order & Shipment Status</option>
              <option value="technical">Technical Support & BIOS</option>
              <option value="warranty">Warranty & RMA Return</option>
              <option value="business">Business & Sponsorship</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none">expand_more</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-on-surface flex items-center gap-1" htmlFor="orderId">
            <span>Order ID / Serial Number</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant font-normal">(Optional)</span>
          </label>
          <input className="w-full bg-surface-container-low rounded-lg px-3.5 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none shadow-sm transition-all uppercase tracking-wider" id="orderId" placeholder="e.g. APX-98240-AR" type="text" name="orderId" value={form.orderId} onChange={handleChange} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md text-on-surface" htmlFor="subjectLine">
            Subject Line
            <span className="text-error">*</span>
          </label>
          <input className="w-full bg-surface-container-low rounded-lg px-3.5 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none shadow-sm transition-all" id="subjectLine" placeholder="Brief summary of request" required type="text" name="subject" value={form.subject} onChange={handleChange} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="font-label-md text-label-md text-on-surface" htmlFor="detailedMessage">
            Detailed Message
            <span className="text-error">*</span>
          </label>
          <span className="font-label-sm text-label-sm text-on-surface-variant">Min. 20 characters</span>
        </div>
        <textarea className="w-full bg-surface-container-low rounded-lg p-3.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none shadow-sm transition-all resize-y" id="detailedMessage" placeholder="Describe your hardware question, target resolution, game performance target, or technical inquiry in detail..." required rows="5" name="message" value={form.message} onChange={handleChange} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="font-label-md text-label-md text-on-surface flex items-center justify-between">
          <span>Hardware Diagnostics / File Attachment</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">Max 25MB</span>
        </label>
        <div className="group relative flex flex-col items-center justify-center p-6 bg-surface-container-low rounded-xl hover:bg-surface-container transition-all cursor-pointer text-center">
          <input accept=".png,.jpg,.jpeg,.pdf,.txt,.log" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" id="fileAttachment" type="file" onChange={handleFile} />
          <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-2">
            <span className="material-symbols-outlined text-[20px]">cloud_upload</span>
          </div>
          <div className="font-title-md text-body-sm font-semibold text-on-surface">Click to upload or drag & drop logs</div>
          <div className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">Attach benchmark photos, DXDiag logs, or crash crash dumps (PNG, JPG, PDF, TXT)</div>
          <div className="mt-2 font-label-md text-label-md text-primary font-bold" id="fileUploadName">{attachment ? `Attached: ${attachment.name} (${(attachment.size / 1024 / 1024).toFixed(2)} MB)` : ""}</div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 pt-2">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input checked={form.updates} className="w-4 h-4 rounded text-primary-container focus:ring-0 focus:outline-none cursor-pointer" type="checkbox" name="updates" onChange={handleChange} />
          <span className="font-body-sm text-body-sm text-on-surface-variant">Send a copy of this support ticket to my email address</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input className="w-4 h-4 rounded text-primary-container focus:ring-0 focus:outline-none cursor-pointer" required type="checkbox" name="consent" checked={form.consent} onChange={handleChange} />
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            I agree to APEX Gaming Technologies
            <a className="text-primary hover:underline" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>Privacy Policy</a>
            and
            <a className="text-primary hover:underline" href="#" onClick={event => { event.preventDefault(); onUnavailable(); }}>Terms of Support</a>
          </span>
        </label>
      </div>
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-[16px] text-secondary">security</span>
          <span>256-Bit SSL Encrypted Support Transmission</span>
        </div>
        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary px-8 py-3.5 rounded-lg font-title-md text-title-md shadow-md transition-all" id="submitBtn" type="submit" disabled={sending}>
          <span>{sending ? "Submitting..." : "Submit Message / Open Support Ticket"}</span>
          <span className="material-symbols-outlined text-[20px]">{sending ? "progress_activity" : "send"}</span>
        </button>
      </div>
      {success && (
    <div className="p-4 rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md flex items-center gap-3 animate-fade-in shadow-sm" id="formSuccessToast">
      <span className="material-symbols-outlined text-[20px] text-secondary">task_alt</span>
      <span>{`Demo support ticket ${ticket} saved to the Mock API.`}</span>
    </div>
    )}
    {error && <p role="alert" className="text-error">{error}</p>}
    </form>
  );
}
