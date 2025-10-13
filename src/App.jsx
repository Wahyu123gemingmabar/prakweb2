import React from 'react'
import './App.css'
import profile from './assets/profile.png' // pastikan nama file sama

const App = () => {
  return (
    <div>
      <header>
        <div className="logo">MASUD</div>
        <nav>
          <ul>
            <li><a href="#">HOME</a></li>
            <li><a href="#">ABOUT</a></li>
            <li><a href="#">SERVICE</a></li>
            <li><a href="#">PORTFOLIO</a></li>
            <li><a href="#">BLOG</a></li>
            <li><a href="#">CONTACT</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h3>WELCOME!</h3>
          <h1>I Am Web Designer</h1>
          <p>
            I'm a Web Developer with extensive experience for over 5 years.
            My expertise is to create and Website design, graphic design and many more...
          </p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-behance"></i></a>
          </div>
        </div>
        <div className="hero-image">
          <img src={profile} alt="Profile" />
        </div>
      </section>
    </div>
  )
}

export default App
