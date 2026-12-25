import { ArrowUp, ArrowUpRight } from "lucide-react";
import { email, links, navigation } from "./profile";
import Crowd from "./crowd";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-columns">
          <div>
            <h2>Asmit.</h2>
            <p>AI Engineer &amp;<br /> Full-Stack Developer.</p>
          </div>
          <nav aria-label="Footer navigation">
            <p>Explore</p>
            <div>{navigation.map(([text, href]) => <a key={href} href={href}>{text}</a>)}</div>
          </nav>
          <div className="footer-email">
            <p>Get in touch</p>
            <a href={links.email}>{email} <ArrowUpRight size={15} /></a>
            <small>© {new Date().getFullYear()} Asmit Kaushal</small>
          </div>
        </div>
        <div className="footer-base">
          <p>See you around.</p>
          <a href="#top">Back to top <ArrowUp size={15} /></a>
        </div>
      </div>
      <Crowd />
    </footer>
  );
}
