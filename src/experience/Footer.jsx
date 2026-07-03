export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Vivien Bui</span>
        <span className="footer-note"><em>shot through frosted glass, on purpose</em></span>
        <span>Sydney / Everywhere</span>
      </div>
    </footer>
  )
}
