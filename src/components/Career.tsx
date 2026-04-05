import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="education">
      <div className="career-container">
        <h2>
          My <span>Education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor Of Science in Information Technology (BSc IT)</h4>
                <h5>Charotar University of Science and Technology (CHARUSAT)</h5>
              </div>
              <h3>2022 - 2025</h3>
            </div>
            <p>
              • CGPA: 8.58
            </p>
          </div>

        </div>

        <div className="cert-section-title" id="certificates">
          <h2 className="cert-heading">Certifications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div className="cert-card" key={index}>
              <div className="cert-card-top">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-date">{cert.date}</span>
              </div>
              <h4 className="cert-title">{cert.title}</h4>
              <div className="cert-footer">
                <span className="cert-id">ID: {cert.id}</span>
                {cert.skills && (
                  <span className="cert-skills">{cert.skills}</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Career;

const certifications = [
  {
    title: "Getting Started with Flutter & Dart",
    issuer: "Packt",
    date: "Apr 2026",
    id: "1RQP8PPMEOZP",
    skills: "Flutter, Dart, Mobile Development",
  },
  {
    title: "ExpressJS Essentials: Building Modern Web APIs",
    issuer: "EDUCBA",
    date: "Mar 2026",
    id: "UF25URM62CUB",
    skills: "Express.js, Node.js, REST API, Web Development",
  },
  {
    title: "Introduction to Deep Learning & Neural Networks with Keras",
    issuer: "IBM",
    date: "Feb 2026",
    id: "LOWITIG13A42",
    skills: "Deep Learning, Neural Networks",
  },
  {
    title: "Getting Started with Git and GitHub",
    issuer: "IBM",
    date: "Nov 2025",
    id: "M3YA0XRT386G",
    skills: "GitHub",
  },
  {
    title: "Relational Database Administration (DBA)",
    issuer: "IBM",
    date: "Nov 2025",
    id: "32L89YQ9G3WE",
    skills: "Database Administration",
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Coursera",
    date: "Dec 2025",
    id: "CR87ON7C08R6",
    skills: "JavaScript",
  },
  {
    title: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University",
    date: "Nov 2025",
    id: "783O2MUJY8NY",
    skills: "Prompt Engineering",
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM",
    date: "Feb 2026",
    id: "BMDOLQPB4S93",
    skills: "Data Science, Machine Learning",
  }
];