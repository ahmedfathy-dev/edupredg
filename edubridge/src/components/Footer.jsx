
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-row">
          <div className="col">
            <h2>Get In Touch</h2>
            <p>Lorem ipsum dolor sit amet.</p>
            <div className="social">
              <a href="#">
                <FaFacebook />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
            </div>
          </div>
          <div className="col">
            <h2>Company info</h2>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Carrier</a></li>
              <li><a href="#">We are hiring</a></li>
              <li><a href="#">blog</a></li>
             
            </ul>
          </div>
          <div className="col">
            <h2>features</h2>
            <ul>
              <li>Business Marketing</li>
              <li>User Analytic</li>
              <li>Live Chat</li>
              <li>Unlimited Support</li>
            </ul>
          </div>
          <div className="col">
            <h2>Resources</h2>
            <ul>
              <li>Ios &amp Andoroid</li>
              <li>Watch aDomo</li>
              <li>Customers</li>
              <li>API</li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy 2025 All right reserved made by{ "  " } <a href="https://Ahmed Fathy.com" target="_blank"><strong className="text-primary">Ahmed Fathy</strong></a></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;