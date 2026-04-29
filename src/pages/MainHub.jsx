import { Link } from 'react-router-dom'
import './MainHub.css'
import { useEffect, useState } from 'react'

export default function MainHub() {
  const [supernovas, setSupernovas] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newSupernova = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }
      setSupernovas(prev => [...prev, newSupernova])

      // Remove supernova after animation finishes
      setTimeout(() => {
        setSupernovas(prev => prev.filter(s => s.id !== newSupernova.id))
      }, 3500)
    }, Math.random() * 2000 + 3000) // 3-5 seconds randomly

    return () => clearInterval(interval)
  }, [])

  // Generate random shooting stars
const shootingStars = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  delay: Math.random() * 25,
  duration: 2 + Math.random() * 2,
  angle: Math.random() * 360,
  startX: Math.random() * 30 + '%', // Left side of page
  startY: Math.random() * 100 + '%', // Full height
}))

  return (
    <div className="main-hub">
      {/* Animated Background Elements */}
      <div className="space-background">
        {/* Comet */}
        <div className="comet"></div>

        {/* Shooting Stars */}
        <div className="shooting-stars-container">
          {shootingStars.map(star => (
            <div
              key={star.id}
              className="shooting-star"
             style={{
              '--delay': `${star.delay}s`,
              '--duration': `${star.duration}s`,
              '--angle': `${star.angle}deg`,
              '--start-x': star.startX,
              '--start-y': star.startY,
             }}
            ></div>
          ))}
        </div>

        {/* Supernovas */}
        <div className="supernovas-container">
          {supernovas.map(supernova => (
            <div
              key={supernova.id}
              className="supernova"
              style={{
                left: `${supernova.x}%`,
                top: `${supernova.y}%`,
              }}
            ></div>
          ))}
        </div>
      </div>

      <img src="/assets/logos/bb-logo.png" alt="BenjieBoi logo" className="main-logo" />
      
      <div className="buttons-container">
        <Link to="/labs" className="brand-button labs-button">
          <img src="/assets/logos/labs-logo.png" alt="BenjieBoi Labs" />
        </Link>
        
        <Link to="/productions" className="brand-button productions-button">
          <img src="/assets/logos/productions-logo.png" alt="BenjieBoi Productions" />
        </Link>
        
        <Link to="/nexus" className="brand-button nexus-button">
          <img src="/assets/logos/nexus-logo.png" alt="BenjieBoi Nexus" />
        </Link>
      </div>

    <footer className="main-footer">
      <div className="footer-left">
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </div>

        <a href="/harjon" className="harjon-button">
          <img src="/public/assets/logos/harjon-logo-trnsp.png" alt="Harjon logo" />
        </a>
    </footer>



    </div>
  )
}