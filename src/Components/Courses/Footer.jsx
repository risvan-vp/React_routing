import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white pt-4 pb-3 mt-auto">
      <div className="container text-center text-md-start">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="text-uppercase">Company</h5>
            <ul className="list-unstyled">
              <li><a href="#!" className="footer-link">About Us</a></li>
              <li><a href="#!" className="footer-link">Careers</a></li>
              <li><a href="#!" className="footer-link">Blog</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5 className="text-uppercase">Support</h5>
            <ul className="list-unstyled">
              <li><a href="#!" className="footer-link">Help Center</a></li>
              <li><a href="#!" className="footer-link">Privacy Policy</a></li>
              <li><a href="#!" className="footer-link">Terms of Service</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5 className="text-uppercase">Follow Us</h5>
            <ul className="list-unstyled">
              <li><a href="#!" className="footer-link">Facebook</a></li>
              <li><a href="#!" className="footer-link">Twitter</a></li>
              <li><a href="#!" className="footer-link">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-3">
          <small>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
