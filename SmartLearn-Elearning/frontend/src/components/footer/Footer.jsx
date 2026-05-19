import React from "react";
import "./footer.css";
import { AiFillFacebook, AiFillTwitterSquare, AiFillInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <p>
          &copy; 2025 Your SmartLearn Platform.<br /> Made with 🧠 <a href="#">Group-09</a>
        </p>
        <div className="social-links">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <AiFillFacebook />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <AiFillTwitterSquare />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <AiFillInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
