
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import "./Header.css";

interface HeaderProps {
  candidateName?: string;
  tagline?: string;
}

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Updates", href: "#updates" },
  { label: "Priorities", href: "#priorities" },
  { label: "Contact", href: "#contact" },
];

export default function Header({
  candidateName = "Candidate Name",
  tagline = "Your representative. Your voice.",
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-container">

        {/* Candidate branding */}
        <a
          href="#home"
          className="header-brand"
          onClick={closeMenu}
        >
          <div className="brand-mark">
            {candidateName.charAt(0).toUpperCase()}
          </div>

          <div className="brand-text">
            <span className="brand-name">
              {candidateName}
            </span>

            <span className="brand-tagline">
              {tagline}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="desktop-navigation">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop contact button */}
        <div className="header-action">
          <Button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get in touch
            <ArrowUpRight size={16} />
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        className={`mobile-navigation ${
          menuOpen ? "mobile-navigation-open" : ""
        }`}
      >
        {navigationLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}

        <Button
          block
          onClick={() => {
            closeMenu();
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Get in touch
          <ArrowUpRight size={16} />
        </Button>
      </div>
    </header>
  );
}
