function Message({ text, type = "info" }) {
  const classes = type === "error"
    ? "bg-red-100 text-red-700"
    : type === "success"
      ? "bg-green-100 text-green-700"
      : "bg-surface-container text-on-surface";

  return <div className={`rounded-xl px-4 py-3 text-sm font-medium ${classes}`}>{text}</div>;
}

export default Message;
