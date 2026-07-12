import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import "../styles/Footer.css"
function Footer() {
  return (
    <footer>
    <div className="footer">
      <a href="https://github.com/yourusername">
        <FontAwesomeIcon icon={faGithub} />
      </a>

      <a href="https://linkedin.com/in/yourusername">
        <FontAwesomeIcon icon={faLinkedin} />
      </a>
      </div>
      <p>&copy;All Rights Are Reserved</p>
    </footer>
  );
}
export default Footer;