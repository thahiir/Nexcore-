import React from 'react'
import "./offers.css"
function Offers() {

    

    const offersData = [
    {
      id: 1,
      title: "Wireless Headphones",
      image: "/wireless.jpeg",
      originalPrice: 2999,
      discount: 40,
    },
    {
      id: 2,
      title: "Gaming Laptop",
      image: "/Roglap.jpeg",
      originalPrice: 69999,
      discount: 25,
    },
    {
      id: 3,
      title: "Head Phone",
      image: "/headphone2.jpeg",
      originalPrice: 4999,
      discount: 30,
    },
  ];

  return (
    <>
     <section className="offers-section">
      <h2 className="offers-title">🔥 Exclusive Offers</h2>

      <div className="offers-grid">
        {offersData.map((item) => {
          const discountedPrice =
            item.originalPrice -
            (item.originalPrice * item.discount) / 100;

          return (
            <div className="offer-card" key={item.id}>
              <div className="discount-badge">
                {item.discount}% OFF
              </div>

              <img src={item.image} alt={item.title} />

              <h3>{item.title}</h3>

              <div className="price-box">
                <span className="original">
                  ₹{item.originalPrice}
                </span>
                <span className="discounted">
                  ₹{discountedPrice}
                </span>
              </div>

              <button className="offer-btn">
                Grab Deal
              </button>
            </div>
          );
        })}
      </div>
    </section>
    
    
    </>
  )
}

export default Offers