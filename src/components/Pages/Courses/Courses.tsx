import React from 'react';
import './Courses.css';

const Courses = () => {
  return (
    <div className="courses">
      <div className="courses-header">
        <h1>Our Courses</h1>
        <p>Choose your path to excellence</p>
      </div>

      <div className="courses-grid">
        <div className="course-card science">
          <h2>Science Stream</h2>
          <div className="course-content">
            <h3>Combinations Available:</h3>
            <ul>
              <li>PCMB (Physics, Chemistry, Mathematics, Biology)</li>
              <li>PCMC (Physics, Chemistry, Mathematics, Computer Science)</li>
              <li>PCMS (Physics, Chemistry, Mathematics, Statistics)</li>
            </ul>
            <div className="highlights">
              <h3>Highlights:</h3>
              <ul>
                <li>Well-equipped laboratories</li>
                <li>Experienced faculty</li>
                <li>Regular practical sessions</li>
                <li>Special coaching for competitive exams</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="course-card commerce">
          <h2>Commerce Stream</h2>
          <div className="course-content">
            <h3>Subjects Covered:</h3>
            <ul>
              <li>Accountancy</li>
              <li>Business Studies</li>
              <li>Economics</li>
              <li>Mathematics/Computer Science</li>
            </ul>
            <div className="highlights">
              <h3>Highlights:</h3>
              <ul>
                <li>Industry-relevant curriculum</li>
                <li>Career guidance</li>
                <li>Practical training</li>
                <li>Expert guest lectures</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="additional-features">
        <h2>Additional Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Career Counseling</h3>
            <p>Professional guidance for future career paths</p>
          </div>
          <div className="feature-card">
            <h3>Entrance Exam Preparation</h3>
            <p>Special coaching for JEE, NEET, and CET</p>
          </div>
          <div className="feature-card">
            <h3>Skill Development</h3>
            <p>Workshops and training programs</p>
          </div>
          <div className="feature-card">
            <h3>Industry Exposure</h3>
            <p>Regular industrial visits and seminars</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
