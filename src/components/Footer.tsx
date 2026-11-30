
import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import "../assets/styles/Footer.scss";

function Footer() {
  return (
    <footer>
      <div className="footer-socials">
        <a
          href="https://github.com/Michael-Nwosu197"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon />
        </a>

        <a
          href="https://www.linkedin.com/in/ugochukwu-nwosu-6690b7320"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </a>

        <a
          href="https://wa.me/2348146519945"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
        >
          <WhatsAppIcon />
        </a>
      </div>

      <p>
        © {new Date().getFullYear()} Nwosu Michael Ugochukwu.
        All Rights Reserved.
      </p>

      <p className="footer-tagline">
        Data Analyst | Data Scientist
      </p>
    </footer>
  );
}

export default Footer;
