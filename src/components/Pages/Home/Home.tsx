import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to Pramana PU College</h1>
        <p>Nurturing Excellence, Building Futures</p>
      </div>
      
      <div className="features-section">
        <div className="feature">
          <h3>Academic Excellence</h3>
          <p>Committed to providing quality education with experienced faculty</p>
        </div>
        <div className="feature">
          <h3>Modern Facilities</h3>
          <p>State-of-the-art laboratories and digital classrooms</p>
        </div>
        <div className="feature">
          <h3>Holistic Development</h3>
          <p>Focus on academics, sports, and extra-curricular activities</p>
        </div>
      </div>

      <div className="announcements">
        <h2>Latest Updates</h2>
        <div className="announcement-list">
          <div className="announcement">
            <h4>2025-26 Admissions Open</h4>
            <p>Applications now being accepted for Science and Commerce streams</p>
          </div>
          <div className="announcement">
            <h4>Academic Excellence</h4>
            <p>100% pass rate in previous academic year</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
