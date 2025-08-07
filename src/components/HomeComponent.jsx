import React from "react";
import '../css/home.css'
import { Link } from "react-router-dom";

const HomeComponent = () => {
  return (
    <div className="homepage">
      {/* navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-secondary">
        <div className="container">
          <Link className="navbar-brand" to="/">Attach ME</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About-Us
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#why-AttachMe">
                  Why Us
                </a>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Here section */}
      <section className="hero-position-relative text-white">
        <img
          src='/images/images.jpeg'
          alt="banner"
          className="banner img-fluid"
        />
        <div className="hero-text position-absolute top-50 start-50 translate-middle text-center bg-primary bg-opacity-50 p-4 rounded">
            <h1>Your First Step Into The Professional World Starts Here</h1>
            <p>Welcome to Attach-Me; your hub to finding meaningful internships and attachments. We help you shape your future</p>
            <a href="#Attachments" className="btn btn-light">Learn more about Attachments</a>
            <a href="#Internships" className="btn btn-light">Learn more about Internships</a>

        </div>
      </section>

      {/* About section */}

      

      {/* Placeholder sections */}
      <section id="about">About Content</section>
      <section id="cbc">CBC Curriculum Content</section>
      <section id="why-AttachMe">Why Us Content</section>
    </div>
  );
};

export default HomeComponent;
