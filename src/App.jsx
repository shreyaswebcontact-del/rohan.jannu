import { Routes, Route, Link, useLocation } from 'react-router-dom'
import './index.css'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Me</Link>
        <Link to="/journey" className={location.pathname === '/journey' ? 'active' : ''}>My high school journey</Link>
        <Link to="/pricing" className={location.pathname === '/pricing' ? 'active' : ''}>Pricing</Link>
      </div>
    </nav>
  )
}

function Home() {
  const scrollToNext = () => {
    document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-wrapper">
      <div className="home-container">
        <div className="hero-text">
          <h1>Hey, I'm Rohan</h1>
          <h2>Your SAT tutor</h2>
        </div>

        <div className="stats-card">
          <h3>Stats</h3>
          <p>First take : 1540</p>
          <p>Second take: 1570</p>
        </div>

        <div className="down-arrow" onClick={scrollToNext}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>

        <div className="hero-portrait">
          <img src="/portrait.png" alt="Rohan Portrait" />
        </div>
      </div>

      <section id="explore" className="why-choose-me">
        <div className="section-content">
          <h2 className="section-title">Why work with me?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="40" height="40">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </div>
              <h3>Recent Experience</h3>
              <p>As a current high school senior and valedictorian, I'm intimately familiar with the current SAT format and the pressures students face.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="40" height="40">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <h3>Targeted Strategies</h3>
              <p>I scored a 1570 by analyzing patterns. I don't just teach math and grammar; I teach how to beat the test itself.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="40" height="40">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Peer-to-Peer</h3>
              <p>No boring lectures. I explain things in ways that actually make sense to high schoolers, keeping sessions engaging and productive.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="section-content">
          <h2 className="section-title">What Students Say</h2>
          <div className="testimonials-marquee-wrapper">
            <div className="testimonials-track">
              {/* Duplicate the array to make the infinite scroll smooth */}
              {[1, 2].map((loopIndex) => (
                <div key={loopIndex} className="testimonials-group">
                  <div className="testimonial-card">
                    <p className="quote">"Rohan helped me boost my math score by 150 points in just a month! He explains concepts way better than my teachers."</p>
                    <p className="author">- Sarah T., Junior</p>
                  </div>
                  <div className="testimonial-card">
                    <p className="quote">"I was stuck at 1300 and couldn't break through. Rohan's test-taking strategies finally got me to the 1450+ range I needed."</p>
                    <p className="author">- Jason M., Senior</p>
                  </div>
                  <div className="testimonial-card">
                    <p className="quote">"The group sessions are actually fun and competitive in a good way. It's the best investment my parents made for my college apps."</p>
                    <p className="author">- Emily R., Junior</p>
                  </div>
                  <div className="testimonial-card">
                    <p className="quote">"His relatable teaching style made studying for the SATs significantly less miserable. Scored a 1520 and couldn't be happier!"</p>
                    <p className="author">- Michael B., Senior</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to reach your dream score?</h2>
          <p>Don't let the SAT hold back your college applications. Let's work together to achieve your absolute best.</p>
          <Link to="/pricing" className="primary-btn">View Pricing & Book</Link>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Rohan's SAT Tutoring. All rights reserved.</p>
      </footer>
    </div>
  )
}

function About() {
  return (
    <div className="page-wrapper">
      <div className="content-card">
        <h1>About Me</h1>
        <h2 className="subtitle">Senior at Emerson High School</h2>
        <p>I am currently the valedictorian of my class and an active member of the track and field team. Through my own experiences navigating high school academics, I realized how critical preparation is for major milestones like the SAT.</p>
        <p>My mission is to expand my reach and use the strategies I've learned to help other students achieve excellent SAT scores, opening doors to their dream colleges.</p>
      </div>
    </div>
  )
}

function Journey() {
  return (
    <div className="page-wrapper">
      <div className="content-card timeline-card">
        <h1>My High School Journey</h1>

        <div className="timeline">
          <div className="timeline-item">
            <h2>Freshman Year</h2>
            <p>Started high school focusing mostly on academics and trying out different clubs. This was when I established strong core study habits.</p>
          </div>
          <div className="timeline-item">
            <h2>Sophomore Year</h2>
            <p>Balanced AP classes with being an active member of the track team. Started light SAT prep during the summer.</p>
          </div>
          <div className="timeline-item">
            <h2>Junior Year</h2>
            <p>Intensive prep year. Took my first SAT and scored 1540. Refined my strategies, worked entirely on my weak spots, and eventually scored 1570!</p>
          </div>
          <div className="timeline-item">
            <h2>Senior Year</h2>
            <p>Currently serving as Valedictorian, finishing up college applications, and focusing on helping my peers achieve their target scores through localized tutoring.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Pricing() {
  return (
    <div className="page-wrapper">
      <div className="content-card transparent">
        <h1 style={{ color: '#111' }}>Pricing Packages</h1>

        <div className="pricing-grid">
          <div className="price-box">
            <h2>One-on-One</h2>
            <div className="price">$50<span>/hr</span></div>
            <p>Personalized SAT tutoring tailored strictly to your weaknesses and learning style.</p>
            <button className="book-btn">Book Now</button>
          </div>

          <div className="price-box">
            <h2>Group SAT</h2>
            <div className="price">$15<span>/hr</span></div>
            <p>Collaborative group sessions focusing on core concepts, strategies, and practice tests.</p>
            <button className="book-btn">Join Group</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
