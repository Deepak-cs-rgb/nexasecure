import './App.css'
import heroImg from './assets/hero.png'

function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">NexaSecure</h1>
        <button className="nav-btn">Contact</button>
      </nav>

      {/* Hero */}
      <section className="hero">
        <img src={heroImg} alt="hero" className="hero-img" />
        <h2>
          Securing the Future with <span>AI & Cybersecurity</span>
        </h2>
        <p>
          We build advanced AI-driven security systems to protect your digital life.
        </p>
        <button className="cta">Get Started</button>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">🔐 Cybersecurity</div>
          <div className="card">🧠 AI Development</div>
          <div className="card">🛡️ Ethical Hacking</div>
          <div className="card">📱 App Development</div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>Projects</h2>
        <div className="project-cards">
          <div className="project">Voice App Lock</div>
          <div className="project">Women Safety SOS</div>
          <div className="project">AI Chatbot</div>
        </div>
      </section>

    </div>
  )
}

export default App