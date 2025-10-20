import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

function Portfolio() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-container">
          <div className="logo">Portfolio</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Header */}
      <header id="home" className="header">
        <div className="container">
          <h1>Hello, I'm Bima</h1>
          <p>web portofolio & UI/UX Designer</p>
          <button className="btn" style={{marginTop: '2rem'}}>View My Work</button>
        </div>
      </header>

      {/* About Section */}
<section id="about" className="section">
  <div className="container">
    <h2 className="section-title">About Me</h2>
    <div className="about-content">
      <div className="profile-container">
        <img 
          src="/images/profile.jpg" 
          alt="My Profile" 
          className="profile-photo"
        />
      </div>
      <div className="about-text">
        <p>
          I am a student at university and my passion is UI/UX Design beginer and im also web developer beginer 
        </p>
        <br />
        <p>
          now i want to creat a robotict with c lenguange, i realy want to learning about robotict for real
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Skills Section */}
      <section id="skills" className="section bg-light">
        <div className="container">
          <h2 className="section-title">My Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Frontend</h3>
              <p>React, JavaScript, HTML5, CSS3, Vue.js</p>
            </div>
            <div className="skill-card">
              <h3>Backend</h3>
              <p>Node.js, Express, MongoDB, MySQL, PHP</p>
            </div>
            <div className="skill-card">
              <h3>Tools</h3>
              <p>Git, Docker, AWS, Figma, VS Code</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">E-Commerce</div>
              <div className="project-content">
                <h3>Online Store</h3>
                <p>Full-featured e-commerce platform with shopping cart and payment integration.</p>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">Task App</div>
              <div className="project-content">
                <h3>Task Manager</h3>
                <p>Productivity app with drag-drop functionality and team collaboration.</p>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">Weather</div>
              <div className="project-content">
                <h3>Weather Dashboard</h3>
                <p>Real-time weather application with 7-day forecast and maps.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section bg-light">
        <div className="container">
          <h2 className="section-title">contact</h2>
          <div className="contact-info">
            <div className="contact-item">
              <h3>Email</h3>
              <p>bimakhairil03@gmail.com</p>
            </div>
            <div className="contact-item">
              <h3>Phone</h3>
              <p>+62 126 4967 890</p>
            </div>
            <div className="contact-item">
              <h3>Location</h3>
              <p>yogyakarta, Indonesia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; </p>
        </div>
      </footer>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>,
)