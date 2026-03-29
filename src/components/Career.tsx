import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Internship <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Developer Intern</h4>
                <h5>ABC Technologies</h5>
              </div>
              <h3>June 2023 - May 2024</h3>
            </div>
            <p>
              Full-Time Internship (1 Year). Developed and maintained 5+ RESTful
              API endpoints using Node.js, reducing average response time by 20%.
              Collaborated with a 4-member Agile team to deliver sprint features
              on schedule and contributed to 3 product releases. Optimized SQL
              queries and database schemas, improving data retrieval performance
              by approximately 30%. Participated in code reviews and helped
              resolve 15+ production issues to improve stability and uptime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;