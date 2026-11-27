
import {
    ArrowUpRight,
    ArrowUp,
  } from "lucide-react";
  
  import type { Candidate } from "../../data/candidates/demoCandidate";
  import "./Footer.css";
  
  interface FooterProps {
    candidate: Candidate;
  
    contact: {
      email: string;
      phone: string;
      address: string;
    };
  
    socialLinks: {
      label: string;
      shortLabel: string;
      href: string;
    }[];
  }
  
  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Updates", href: "#updates" },
    { label: "Priorities", href: "#priorities" },
    { label: "Contact", href: "#contact" },
  ];
  
  export default function Footer({
    candidate,
    contact,
    socialLinks,
  }: FooterProps) {
    return (
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-main">
  
            <div className="footer-brand">
              <a href="#home" className="footer-logo">
                {candidate.name.charAt(0).toUpperCase()}
              </a>
  
              <div>
                <h3>{candidate.name}</h3>
                <span>
                  {candidate.party} · {candidate.constituency}
                </span>
              </div>
  
              <p>
                Committed to public service, transparency
                and responsible representation.
              </p>
            </div>
  
            <div className="footer-navigation">
              <h4>Explore</h4>
  
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
  
            <div className="footer-contact">
              <h4>Get in touch</h4>
  
              <a href={`mailto:${contact.email}`}>
                {contact.email}
                <ArrowUpRight size={14} />
              </a>
  
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                {contact.phone}
                <ArrowUpRight size={14} />
              </a>
  
              <span>{contact.address}</span>
            </div>
  
            <div className="footer-social">
              <h4>Follow along</h4>
  
              <div className="footer-social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {social.shortLabel}
                  </a>
                ))}
              </div>
  
              <p>
                Stay connected with our activities and announcements.
              </p>
            </div>
  
          </div>
  
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {candidate.name}.
              All rights reserved.
            </span>
  
            <span className="footer-disclaimer">
              Official information and public updates.
            </span>
  
            <a href="#home" className="footer-back-top">
              Back to top
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
    );
  }
  