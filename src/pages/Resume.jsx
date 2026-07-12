import React from 'react';
import '../styles/Resume.css';

const Resume = () => {
  return (
    <div className="resume-page">
      <h1 className="name">Akshitha Chapa</h1>
      <p className="location">vizayanagaram, Andhra Pradesh</p>
      <p className="contact">
        📞 +91 9392905202 | 📧 akshitha.chapa@gmail.com | <a href="https://akshithachapa.github.io/Portofolio/" target="_blank">Portfolio</a> | <a href="https://www.linkedin.com/in/akshitha-chapa-992b4227b/" target="_blank">LinkedIn</a>
      </p>

      <section>
        <h2>Objective</h2>
        <p>
          A dedicated computer science engineering graduate with a strong academic record and experience in cross-team collaboration.
          Passionate about designing, implementing, and securing software, with a commitment to delivering high-quality results and service.
        </p>
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          <li><strong>B.Tech - CSE</strong> | RGUKT Srikakulam | CGPA: 8.6</li>
          <li><strong>Pre-University Course</strong> | RGUKT Srikakulam | CGPA: 8.93</li>
          <li><strong>SSC</strong> | ZPHS JARAJAPUPETA | score: 556/600</li>
        </ul>
      </section>

      <section>
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Languages:</strong> C, MySQL, JavaScript</li>
          <li><strong>Frameworks & Tech:</strong> HTML, CSS, JQuery, Bootstrap, ReactJS, NodeJS, ExpressJs, ReactNative</li>
          <li><strong>Tools:</strong> Git, VS Code, Canva</li>
          <li><strong>Others:</strong> DBMS, Communication, Leadership, Teamwork</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>

        <div className="project">
          <h3>🌐 Personal Portfolio Website</h3>
          <ul>
            <li>Responsive portfolio highlighting skills, resume, projects, and certificates.</li>
            <li><strong>Tech Stack:</strong> HTML, CSS, JS, Bootstrap, jQuery</li>
          </ul>
        </div>
        <div className="project">
          <h3>🦷 Real-Time Dental Labs Automation Software</h3>
          <p>Role: Frontend Developer | Mar 2022 – July 2022</p>
          <ul>
            <li>Developed a web app to manage dental business operations, doctor orders, and reports.</li>
            <li>Tech Stack: HTML, CSS, JS, jQuery, Bootstrap, Node.js, Express, Sequelize, MySQL</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Research Projects</h2>
        <ul>
          <li><strong>💸 Expense Tracker App:</strong> Gmail integration, regex processing, Node.js backend, React frontend.</li>
          <li><strong>🌾 AgriConnect:</strong> AI voice input, ML price prediction, multilingual farmer interface.</li>
          <li><strong>🚌 Smart Ticket Route Finder:</strong> Suggests alternate bus routes for unavailable seats based on location data.</li>
        </ul>
      </section>

      <section>
        <h2>Certifications & Workshops</h2>
        <ul>
          <li>🎓 Generative AI for Programming – RGUKT Workshop (Prof. Viraj Kumar, IISc)</li>
          <li>📜 ReactJS Complete Course – Infosys</li>
          <li>🛠️ Real-Time Project Certification – BDLABS</li>
          <li>📘 IR4.0 Foundation – TechSaksham</li>
        </ul>
      </section>

      <section>
        <h2>Extra Curricular Activities</h2>
        <ul>
          <li><strong>🧑‍🏫 executive member:</strong>executive member in competitive exam club.And help to student community.</li>
        </ul>
      </section>
    </div>
  );
};

export default Resume;
