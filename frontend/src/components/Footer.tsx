import { Link } from "react-router-dom";

import "./Footer.css";

type Props = {
  /** When true renders on a dark background (used on ThankYou hero). */
  variant?: "light" | "dark";
};

/**
 * Discreet legal footer used across every public page.
 * Kept intentionally simple so the same block can be re-used inside a WordPress
 * shortcode/plugin build without extra dependencies.
 */
export default function Footer({ variant = "light" }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className={`footer ${variant === "dark" ? "footer--dark" : ""}`} data-testid="site-footer">
      <div className="footer__inner">
        <ul className="footer__links">
          <li>
            <Link to="/privacidade" className="footer__link" data-testid="footer-privacy-link">
              Política de Privacidade
            </Link>
          </li>
          <li>
            <Link to="/termos" className="footer__link" data-testid="footer-terms-link">
              Termos de Utilização
            </Link>
          </li>
          <li>
            <a
              href="mailto:Pontiscore@gmail.com"
              className="footer__link"
              data-testid="footer-contact-link"
            >
              Contacto
            </a>
          </li>
        </ul>
        <p className="footer__copy">© {year} PontiScore</p>
      </div>
    </footer>
  );
}
