import "../styles/Portfolio.css";

const projects = [
  {
    title: "Temple Management System",
    description: "MERN Stack Project",
    image: "https://via.placeholder.com/400x250",
    github: "#",
    live: "#",
  },
  {
    title: "Weather App",
    description: "React + API",
    image: "https://via.placeholder.com/400x250",
    github: "#",
    live: "#",
  },
  {
    title: "Hospital Management",
    description: "HTML CSS JavaScript",
    image: "https://via.placeholder.com/400x250",
    github: "#",
    live: "#",
  },
];

function Portfolio() {
  return (
    <section className="portfolio">

      <h1>My Projects</h1>

      <div className="project-container">

        {projects.map((project,index)=>(
          <div className="card" key={index}>

            <img src={project.image} alt={project.title}/>

            <div className="content">

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="buttons">
                <a href={project.github}>GitHub</a>
                <a href={project.live}>Live Demo</a>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Portfolio;