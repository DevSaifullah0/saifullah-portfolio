// Re-mounts on each navigation: a short fade, no movement.
export default function Template({ children }) {
  return <div className="fade-in">{children}</div>;
}
