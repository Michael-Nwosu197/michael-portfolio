
import React from "react";
import "../assets/styles/Contact.scss";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

function Contact() {
  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Get In Touch</h1>

          <p>
            Interested in working together or discussing a data-related
            opportunity? I'd be happy to hear from you.
          </p>

          <div className="contact-links">
            <a className="contact-link email-link" href="mailto:michealjay197@gmail.com">
              <EmailIcon />
              <span>Email Me</span>
            </a>

            <a
              className="contact-link linkedin-link"
              href="https://www.linkedin.com/in/ugochukwu-nwosu-6690b7320"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>npm run build
            </a>

            <a
              className="contact-link github-link"
              href="https://github.com/Michael-Nwosu197"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>

            <a
              className="contact-link whatsapp-link"
              href="https://wa.me/2348146519945"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
