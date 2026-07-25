import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">
          <span className="about-white">About</span>{" "}
          <span className="me-color">Me</span>
        </h3>
        <p className="para">
          Hello, I am Atharv Babar, an enthusiastic Full-Stack Developer passionate
          about building scalable, intelligent, and user-focused applications. I enjoy
          solving real-world problems through clean, efficient code and transforming
          ideas into impactful digital products that deliver meaningful user
          experiences.
        </p>

        <p className="para">
          I love working with modern technologies, especially Java, Spring Boot, React,
          AWS, and AI-powered solutions. Whether it's designing backend architectures,
          building cloud-native applications, or exploring new technologies, I am
          always eager to learn, innovate, and continuously improve my skills while
          creating software that makes a difference.
        </p>
      </div>
    </div>
  );
};

export default About;
