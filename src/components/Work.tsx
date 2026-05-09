import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projectImages } from "../assets/assets";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
    id: "01",
    name: "Scramblo",
    category: "Content Publishing Platform",
    tools:
      "Spring Boot, React, Kafka, WebSocket, PostgreSQL, Redis, Docker, AWS",
    image: projectImages.scramblo,
  },
  {
    id: "02",
    name: "SpotAlert",
    category: "Accident Detection System",
    tools:
      "React Native, Spring Boot, MongoDB, JWT, Redis, Docker, AWS EC2",
    image: projectImages.spotalert,
  },
  {
    id: "03",
    name: "CloudOptix",
    category: "AWS Cost Optimization Platform",
    tools:
      "AWS Lambda, API Gateway, DynamoDB, Serverless Architecture",
    image: projectImages.cloudoptix,
  },
  {
    id: "04",
    name: "VaultIQ",
    category: "Smart Finance Management Platform",
    tools:
      "React, Spring Boot, MongoDB, JWT Authentication, Chart.js, Docker",
    image: projectImages.vaultiq,
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");

      if (box.length === 0) return;

      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;

      const rect = box[0].getBoundingClientRect();

      const parentWidth =
        box[0].parentElement!.getBoundingClientRect().width;

      const padding =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;

      translateX =
        rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Cleanup
    return () => {
      timeline.kill();

      // ERROR FIX:
      // ScrollTrigger was registered but not properly cleaned before
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.id}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>

                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>

              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;