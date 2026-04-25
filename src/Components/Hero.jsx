import React from 'react'
import './hero.css'

function Hero() {
  return (
    <>

    <section className="features">
  <div className="feature">
    <div className="icon">🚚</div>
    <div>
      <h4>Free Shipping</h4>
      <p>Free Shipping On All Orders</p>
    </div>
  </div>

  <div className="feature">
    <div className="icon">💰</div>
    <div>
      <h4>Money Guarantee</h4>
      <p>30 Day Money Back</p>
    </div>
  </div>

  <div className="feature">
    <div className="icon">🎧</div>
    <div>
      <h4>Online Support 24/7</h4>
      <p>Technical Support 24/7</p>
    </div>
  </div>

  <div className="feature">
    <div className="icon">💳</div>
    <div>
      <h4>Secure Payment</h4>
      <p>All Cards Accepted</p>
    </div>
  </div>
</section>

    </>
  )
}

export default Hero