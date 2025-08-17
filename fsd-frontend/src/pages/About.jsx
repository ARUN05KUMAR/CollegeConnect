import React from 'react';
import '../css/About.css'; // import the CSS file

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">About College Connect</h1>
        <p className="about-subtitle">
          <strong>Empowering Education Through Seamless Connectivity</strong>
        </p>

        <section className="about-section">
          <h2 className="about-heading">Our Vision</h2>
          <p className="about-text">
            To become the leading digital ecosystem for academic institutions and students, fostering transparent interactions, simplifying processes, and empowering the future of education.
          </p>
        </section>

        <section className="about-section">
          <h2 className="about-heading">What We Offer</h2>
          <ul className="about-list">
            <li><strong>For Colleges:</strong> Profile management, document uploads, admin tools.</li>
            <li><strong>For Students:</strong> Personalized dashboards, college updates, document access.</li>
          </ul>
        </section>

        <section className="about-section">
          <h2 className="about-heading">Why College Connect?</h2>
          <ul className="about-list">
            <li>User-friendly interface for admins and students</li>
            <li>Secure, role-based access control</li>
            <li>Cloud-based storage for media and documents</li>
            <li>Scalable for multiple institutions</li>
          </ul>
        </section>

        <section className="about-section">
          <h2 className="about-heading">Made With Passion</h2>
          <p className="about-text">
            Built by a team of tech enthusiasts aiming to digitize and enhance the education ecosystem using modern tools and technologies.
          </p>
        </section>

        <section className="about-section">
          <h2 className="about-heading">Get in Touch</h2>
          <p className="about-text">
            We'd love to hear your feedback and answer your questions!
            <br />
            Email us at: <a href="mailto:support@collegeconnect.com" className="about-link">support@collegeconnect.com</a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
