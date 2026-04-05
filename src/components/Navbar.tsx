import { useState, useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import AvatarModal from "./AvatarModal";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const rdRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const target = e.currentTarget as HTMLAnchorElement;
          const section = target.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });

    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });
  }, []);

  const handleAvatarOpen = (e: React.MouseEvent) => {
    e.preventDefault();
    if (rdRef.current) {
      setSourceRect(rdRef.current.getBoundingClientRect());
    }
    setIsAvatarOpen(true);
  };

  return (
    <>
      <div className="header">
        <a
          href="mailto:rachitdesai12@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          rachitdesai12@gmail.com
        </a>
        <a
          href="/#"
          ref={rdRef}
          className="navbar-title"
          data-cursor="disable"
          onClick={handleAvatarOpen}
          style={{ cursor: "pointer" }}
        >
          RD
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#education" href="#education">
              <HoverLinks text="EDUCATION" />
            </a>
          </li>
          <li>
            <a data-href="#certificates" href="#certificates">
              <HoverLinks text="CERTIFICATES" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>

      <AvatarModal
        isOpen={isAvatarOpen}
        onClose={() => setIsAvatarOpen(false)}
        sourceRect={sourceRect}
      />
    </>
  );
};

export default Navbar;