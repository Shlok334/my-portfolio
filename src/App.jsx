
import './App.css'
import profilePic from './assets/photo.jpeg'

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Shlok<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="tagline">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Shlok Gupta</span>
          </h1>

          <h2>Software Developer | Java & Full-Stack Developer</h2>

          <p className="intro">
            I am a B.Tech student specializing in Artificial
            Intelligence and Machine Learning, passionate about
            software development, problem-solving and building
            innovative web and AI-powered applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              Explore Projects
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>
        </div>

        {/* Profile Photograph */}
        <div className="hero-image">
          <img
            src={profilePic}
            alt="Shlok Gupta"
            className="profile-img"
          />
        </div>

      </section>

      {/* About Section */}
      <section className="section" id="about">
        <p className="section-label">GET TO KNOW ME</p>

        <h2>About <span>Me</span></h2>

        <p className="section-description">
          I am pursuing Bachelor of Technology in Artificial
          Intelligence and Machine Learning at Technocrats
          Institute of Technology, Bhopal, with a CGPA of 7.86.
          I enjoy developing software applications, exploring
          new technologies and solving programming challenges.
          My interests include Java programming, full-stack
          development and AI-powered applications.
        </p>

        <div className="about-details">
          <p><strong>Degree:</strong> B.Tech (AIML)</p>
          <p><strong>College:</strong> Technocrats Institute of Technology</p>
          <p><strong>CGPA:</strong> 7.86</p>
          <p><strong>Location:</strong> Bhopal, India</p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section" id="skills">
        <p className="section-label">WHAT I KNOW</p>

        <h2>Technical <span>Skills</span></h2>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Programming Languages</h3>
            <p>Java, JavaScript</p>
          </div>

          <div className="skill-card">
            <h3>Frontend Development</h3>
            <p>HTML, CSS, React.js</p>
          </div>

          <div className="skill-card">
            <h3>Backend Development</h3>
            <p>Node.js, Express.js</p>
          </div>

          <div className="skill-card">
            <h3>Database</h3>
            <p>MongoDB</p>
          </div>

          <div className="skill-card">
            <h3>Core CS Concepts</h3>
            <p>OOPS, DBMS, Operating Systems</p>
          </div>

          <div className="skill-card">
            <h3>Tools & Platforms</h3>
            <p>GitHub, VS Code, Eclipse</p>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <p className="section-label">MY RECENT WORK</p>

        <h2>Featured <span>Projects</span></h2>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">
            <span className="project-number">01</span>

            <h3>Employee Management System</h3>

            <p>
              Developed a full-stack employee management
              application with Role-Based Access Control,
              separate admin and employee dashboards,
              task assignment and real-time task tracking.
              Integrated JWT authentication and MongoDB
              for secure and persistent data management.
            </p>

            <span className="tech">
              React.js | Tailwind CSS | Node.js |
              Express.js | MongoDB
            </span>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <span className="project-number">02</span>

            <h3>Voice Translator AI</h3>

            <p>
              Developed an AI-powered voice translation
              application with speech recognition,
              automatic language detection, multilingual
              translation and text-to-speech functionality.
              Integrated OpenAI API with interactive
              voice controls and translation history.
            </p>

            <span className="tech">
              React Native | Expo | Node.js |
              Express.js | OpenAI API
            </span>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <span className="project-number">03</span>

            <h3>AttendEase</h3>

            <p>
              Developed a smart student attendance
              management solution as part of Smart India
              Hackathon 2025, focusing on location-based
              attendance verification and attendance analytics.
            </p>

            <span className="tech">
              React | Firebase | GPS | Bluetooth
            </span>
          </div>

        </div>
      </section>

      {/* Achievements Section */}
      <section className="section" id="achievements">
        <p className="section-label">MY MILESTONES</p>

        <h2>Achievements & <span>Certifications</span></h2>

        <div className="achievement-card">
          <h3>Salesforce Certified Platform Developer</h3>
          <p>Salesforce | August 2026</p>
        </div>

        <div className="achievement-card">
          <h3>National Finalist - Smart India Hackathon 2025</h3>
          <p>Recognized as a National Finalist in SIH 2025.</p>
        </div>

        <div className="achievement-card">
          <h3>Problem Solving - CodeChef</h3>
          <p>Completed 500–1000 rating questions using Java.</p>
        </div>

        <div className="achievement-card">
          <h3>350+ Coding Problems Solved</h3>
          <p>Solved programming problems across different platforms.</p>
        </div>
      </section>

      {/* Education Section */}
      <section className="section" id="education">
        <p className="section-label">MY ACADEMIC BACKGROUND</p>

        <h2>My <span>Education</span></h2>

        <div className="achievement-card">
          <h3>Bachelor of Technology (AIML)</h3>
          <p>Technocrats Institute of Technology, Bhopal</p>
          <p>CGPA: 7.86 (Till 6th Semester)</p>
        </div>

        <div className="achievement-card">
          <h3>Higher Secondary Education</h3>
          <p>Devrat Academic Higher Secondary School</p>
          <p>Percentage: 74%</p>
        </div>

        <div className="achievement-card">
          <h3>Secondary Education</h3>
          <p>Devrat Academic Higher Secondary School</p>
          <p>Percentage: 71%</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" id="contact">
        <p className="section-label">LET'S CONNECT</p>

        <h2>Contact <span>Me</span></h2>

        <p className="section-description">
          I am always interested in learning, collaborating
          and exploring new opportunities. Feel free to
          connect with me.
        </p>

        <div className="contact-links">

          <a href="mailto:shlokartworld@gmail.com">
            Email Me
          </a>

          <a
            href="https://github.com/Shlok334"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/shlok-gupta-b49a24296"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Shlok Gupta. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
