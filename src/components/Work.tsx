import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Online Examination System",
    category: "Python, Django, Web Development",
    tools:
      "A web-based system enabling digital exam creation, management, and evaluation through a structured and user-friendly interface.",
    image: "/images/online_exam_system.png",
    link: "https://github.com/rachitdesaii/online-examination-system.git",
  },
  {
    title: "Easy Attendance App",
    category: "Android Development, Kotlin",
    tools:
      "Android-based Attendance Management Application designed to simplify and digitize the process of recording and managing attendance.",
    image: "/images/easy_attendance_app.png",
    link: "https://github.com/rachitdesaii/easy-attendance-app.git",
  },
  {
    title: "Bank Management System (C++)",
    category: "C++",
    tools:
      "Console-based system simulating basic banking operations (create, deposit, withdraw, inquiry) demonstrating OOP concepts.",
    image: "/images/bank_management_cpp.png",
    link: "https://github.com/rachitdesaii/bank-management-system-cpp.git",
  },
  {
    title: "Database Application (.NET)",
    category: ".NET Framework, SQL Server, C#",
    tools:
      "A .NET-based Database Application developed using C# to perform database operations such as insert, update, delete, and retrieve records using SQL Server.",
    image: "/images/database_app_dotnet.png",
    link: "https://github.com/rachitdesaii/database-application-dotnet.git",
  },
  {
    title: "Static News Website (Frontend)",
    category: "HTML, CSS, JavaScript",
    tools:
      "A responsive multi-category News Website built with HTML, CSS, and JavaScript, featuring sections for General, Sports, Technology, Government, and Entertainment news with clean navigation and an organized layout.",
    image: "/images/news_website_frontend.png",
    link: "https://github.com/rachitdesaii/static-newspaper-website.git",
  },
  {
    title: "Snake and Ladders Game",
    category: "Programming Logic, Game Development",
    tools:
      "A classic digital implementation of the traditional board game. Focuses on turn-based logic, random dice generation, and rule-based movement in an interactive console-friendly format.",
    image: "/images/snake_ladders_game.png",
    link: "https://github.com/rachitdesaii/snake-and-ladders-game.git",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2 style={{ textAlign: "center" }}>
          My <span>Projects</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Highlights</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;