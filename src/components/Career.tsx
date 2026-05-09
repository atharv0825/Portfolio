import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer Intern</h4>
                <h5>EdTech India Institute of Technology Bombay</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Worked on CodeMinder, an AI-powered coding and interview preparation
              platform. Developed responsive frontend interfaces and integrated REST APIs
              for real-time user progress and assessment tracking.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer Intern</h4>
                <h5>SOFTTRON</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Designed and implemented database structures for Code M8, managing users,
              teams, and event participation while ensuring data consistency and
              scalability.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack & Cloud Developer</h4>
                <h5>Currently Building Scramblo</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developing Scramblo, a scalable content publishing platform with real-time
              notifications, event-driven architecture, and cloud-native deployment using
              Spring Boot, React, Kafka, WebSocket, PostgreSQL, Redis, Docker, and AWS.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
