export function Sticker({ className = '', children }) {
  return <span className={`floating-sticker ${className}`}>{children}</span>;
}
