import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Logo size={18} />
        <span>motivv</span>
      </div>
      <p>Built by an independent developer. Set in Allo by Josh Puckett.</p>
      <div className="footer-links">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <span>© 2026 Motivv</span>
      </div>
    </footer>
  );
}
