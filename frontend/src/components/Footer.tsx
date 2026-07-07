import { Facebook, Instagram, Linkedin } from "lucide-react";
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
              href="mailto:contacto@pontiscore.pt"
              className="footer__link"
              data-testid="footer-contact-link"
            >
              Contacto
            </a>
          </li>
        </ul>
        <ul className="footer__socials" aria-label="Redes sociais">
          <li>
            <a
              href="https://www.instagram.com/pontiscore/"
              target="_blank"
              rel="noreferrer"
              className="footer__social"
              aria-label="Instagram"
              data-testid="footer-instagram-link"
            >
              <Instagram size={16} />
            </a>
          </li>
          <li>
            <a
              href="https://facebook.com/pontiscore"
              target="_blank"
              rel="noreferrer"
              className="footer__social"
              aria-label="Facebook"
              data-testid="footer-facebook-link"
            >
              <Facebook size={16} />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/pontiscore"
              target="_blank"
              rel="noreferrer"
              className="footer__social"
              aria-label="LinkedIn"
              data-testid="footer-linkedin-link"
            >
              <Linkedin size={16} />
            </a>
          </li>
        </ul>
        <p className="footer__copy">© {year} PontiScore</p>
      </div>
    </footer>
  );
}
