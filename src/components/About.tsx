import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">Summary</h3>
        <p className="para">
          BSc IT graduate from <span className="highlight">Charusat University</span> with strong knowledge of Python, Java, C/C++, DBMS, Android Development, Git-GitHub, Data Structures and Algorithms, Data Science, OOPs, and Web Development.
        </p>
        <p className="para">
          Currently pursuing <span className="highlight">MSc IT</span> to further strengthen my technical expertise and research-oriented knowledge in the field of Information Technology.Passionate about building efficient and intelligent technology solutions.
        </p>
        <p className="para">
          I have developed an entrepreneurial mindset through managing independent <span className="highlight">IT projects</span>, gaining hands-on experience in problem-solving, data handling, and client-focused tasks. I am actively seeking opportunities to begin my IT career and grow professionally.
        </p>
      </div>
    </div>
  );
};

export default About;