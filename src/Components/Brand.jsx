import React from 'react'
import "./brand.css"
function Brand() {
    const brands = [
  { id: 1, img: "/Sony.png", name: "Sony" },
  { id: 2, img: "/Jbl.png", name: "JBL" },
  { id: 3, img: "/bose.png", name: "Bose" },
  { id: 4, img: "/apple.png", name: "Apple" },
  { id: 5, img: "/samsung.png", name: "Samsung" },
  { id: 6, img: "/asus.png", name: "Asus" },
];
  return (
    <>
    <section className="brand-section">
      <h2>Trusted by Top Brands</h2>

      <div className="brand-container">
        {brands.map((brand) => (
          <div className="brand-card" key={brand.id}>
            <img src={brand.img} alt={brand.name} />
          </div>
        ))}
      </div>
    </section>
    
    
    
    </>
  )
}

export default Brand