import "../styles/Certificates.css";

const certificates = [
  {
    title: "React Development",
    organization: "Coursera",
    image: "https://via.placeholder.com/400x280",
  },
  {
    title: "Python Programming",
    organization: "Infosys Springboard",
    image: "https://via.placeholder.com/400x280",
  },
  {
    title: "JavaScript",
    organization: "Udemy",
    image: "https://via.placeholder.com/400x280",
  },
];

function Certificate() {
  return (
    <section className="certificate">

      <h1>Certificates</h1>

      <div className="certificate-container">

        {certificates.map((item,index)=>(
          <div className="certificate-card" key={index}>

            <img src={item.image} alt={item.title}/>

            <h2>{item.title}</h2>

            <p>{item.organization}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Certificate;