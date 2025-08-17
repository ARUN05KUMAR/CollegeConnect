import React from 'react';
import '../css/Footer.css';

const Footer = () => {
  return (
    <footer className='footer'>
      <div className="footer-container">
        <div className="footer-about">
          <h3>About College Connect</h3>
          <p>
            College Connect is a platform where colleges can register, post upcoming events,
            and share updates. Students can explore various colleges, view events, and stay informed
            about campus activities all in one place.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/register">College Register</a></li>
            <li><a href="/login">Student Login</a></li>
            <li><a href="/events">Explore Events</a></li>
            <li><a href="/colleges">Colleges</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@collegeconnect.com</p>
          <p>Phone: +91 96290 92219</p>
          <p>Address: 123, PTU, Puducherry, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} College Connect. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
