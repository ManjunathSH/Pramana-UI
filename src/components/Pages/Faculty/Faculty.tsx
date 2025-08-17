import React from 'react';
import './Faculty.css';

const Faculty = () => {
  return (
    <div className="faculty">
      <div className="faculty-header">
        <h1>Our Faculty</h1>
        <p>Meet our team of experienced educators</p>
      </div>

      <div className="departments">
        <section className="department">
          <h2>Science Department</h2>
          <div className="faculty-grid">
            <div className="faculty-card">
              <div className="faculty-info">
                <h3>Dr. Ramesh Kumar</h3>
                <p className="designation">HOD Physics</p>
                <p className="qualification">Ph.D. in Physics</p>
                <p className="experience">15+ years of experience</p>
              </div>
            </div>
            <div className="faculty-card">
              <div className="faculty-info">
                <h3>Dr. Priya Sharma</h3>
                <p className="designation">HOD Chemistry</p>
                <p className="qualification">Ph.D. in Chemistry</p>
                <p className="experience">12+ years of experience</p>
              </div>
            </div>
            <div className="faculty-card">
              <div className="faculty-info">
                <h3>Prof. Suresh Rao</h3>
                <p className="designation">Mathematics</p>
                <p className="qualification">M.Sc. Mathematics</p>
                <p className="experience">10+ years of experience</p>
              </div>
            </div>
          </div>
        </section>

        <section className="department">
          <h2>Commerce Department</h2>
          <div className="faculty-grid">
            <div className="faculty-card">
              <div className="faculty-info">
                <h3>Prof. Meena Patel</h3>
                <p className="designation">HOD Commerce</p>
                <p className="qualification">M.Com, CA</p>
                <p className="experience">14+ years of experience</p>
              </div>
            </div>
            <div className="faculty-card">
              <div className="faculty-info">
                <h3>Prof. Rajesh Iyer</h3>
                <p className="designation">Economics</p>
                <p className="qualification">M.A. Economics</p>
                <p className="experience">8+ years of experience</p>
              </div>
            </div>
            <div className="faculty-card">
              <div className="faculty-info">
                <h3>Prof. Anjali Desai</h3>
                <p className="designation">Business Studies</p>
                <p className="qualification">MBA, M.Com</p>
                <p className="experience">11+ years of experience</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="faculty-achievements">
        <h2>Faculty Achievements</h2>
        <div className="achievements-grid">
          <div className="achievement-card">
            <h3>Research Publications</h3>
            <p>Our faculty members have published numerous research papers in renowned journals</p>
          </div>
          <div className="achievement-card">
            <h3>Awards & Recognition</h3>
            <p>Multiple state and national level awards for teaching excellence</p>
          </div>
          <div className="achievement-card">
            <h3>Professional Development</h3>
            <p>Regular participation in workshops and training programs</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;
