import "../styles/About.css";

function About() {
  return (
    <section className="about">
      <div className="container">

        <h1>About Me</h1>

        <p>
          Hello! I'm <strong>Your Name</strong>, a passionate Full Stack
          Developer who enjoys building modern, responsive, and user-friendly
          web applications.
        </p>

        <p>
          I specialize in HTML, CSS, JavaScript, React.js, Node.js,
          Express.js, MongoDB, and Python. I love solving real-world
          problems through technology and continuously improving my skills.
        </p>

        <div className="about-info">

          <div className="box">
            <h3>Education</h3>
            <p>B.Tech - Computer Science & Engineering</p>
          </div>

          <div className="box">
            <h3>Experience</h3>
            <p>Fresher | MERN Stack Projects</p>
          </div>

          <div className="box">
            <h3>Location</h3>
            <p>Andhra Pradesh, India</p>
          </div>

          <div className="box">
            <h3>Email</h3>
            <p>yourmail@gmail.com</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;