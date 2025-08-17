import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1>About Pramana PU College</h1>
        <p>Excellence in Education Since 2009</p>
      </div>

      <div className="about-content">
        <section className="mission-vision">
          <div className="mission">
            <h2>Our Mission</h2>
            <p>To provide quality education that empowers students with knowledge, skills, and values necessary for lifelong success.</p>
          </div>
          <div className="vision">
            <h2>Our Vision</h2>
            <p>To be a leading educational institution that nurtures future leaders and innovators through holistic development.</p>
          </div>
        </section>

        <section className="facilities">
          <h2>Our Facilities</h2>
          <div className="facilities-grid">
            <div className="facility">
              <h3>Science Laboratories</h3>
              <p>State-of-the-art labs for Physics, Chemistry, and Biology</p>
            </div>
            <div className="facility">
              <h3>Digital Library</h3>
              <p>Extensive collection of digital and print resources</p>
            </div>
            <div className="facility">
              <h3>Sports Complex</h3>
              <p>Modern indoor and outdoor sports facilities</p>
            </div>
            <div className="facility">
              <h3>Smart Classrooms</h3>
              <p>Technology-enabled learning environments</p>
            </div>
          </div>
        </section>

        <section className="why-choose">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Experienced and dedicated faculty</li>
            <li>Comprehensive curriculum</li>
            <li>Individual attention to students</li>
            <li>Regular parent-teacher interactions</li>
            <li>Focus on extra-curricular activities</li>
            <li>Safe and nurturing environment</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;
