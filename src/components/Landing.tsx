import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1 style={{ whiteSpace: "nowrap" }}>
              RACHIT <span>DESAI</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3 style={{ textAlign: "center", width: "120%", marginLeft: "-5px" }}>Currently Pursuing</h3>
            <h2 className="landing-info-h2" style={{ justifyContent: "center" }}>
              <div className="landing-h2-1">MSc IT</div>
              <div className="landing-h2-2" style={{ left: "50%", transform: "translateX(-50%)" }}>Student</div>
            </h2>
            <h2 style={{ marginTop: "5px", justifyContent: "center", width: "120%", marginLeft: "-5px" }}>
              <div className="landing-h2-info">Software</div>
              <div className="landing-h2-info-1" style={{ left: "50%", transform: "translateX(-50%)" }}>Developer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;