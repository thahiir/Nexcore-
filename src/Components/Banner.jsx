import React from 'react'
import './banner.css'

function Banner() {
  return (
    <>
    <section className="about-banner">

  <div className="about-content">
    <h1>
      Premium Sound <br /> Experience
    </h1>

    <p>
      Designed for comfort, built for performance — 
      immerse yourself in pure wireless audio.
    </p>

    <button className="about-btn">Explore Collection</button>
  </div>

  <div className="about-image">
    <img src="/headphonebanner.jpg" alt="Headphones" />
  </div>

</section>

    
    </>
  )
}

export default Banner