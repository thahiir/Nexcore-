import React from 'react'
import './section1.css' 
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
function Section1() {
  const {addToCart} = useCart();
  const navigate = useNavigate();
  const handlelogin = ()=>{
    navigate("/login");}
  return (
    <>
   <section className='main container'>

  <div className='maintext'>
    <p className='h4 fw-bold text-danger fs-4'>Beat Solo</p>
    <p className='h1 fw-bold text-dark fs-1'>Wireless Headphone</p>
    <button className=' butt mt-4'>
      More to Know
    </button>
  </div>

  <div className=''>
    <p className='h3 fw-bold text-danger'>Description</p>
    <p className='text-dark fw-semibold'>
      Accurate reproduction of frequencies across the audible spectrum,<br />
      from deep bass to high treble.
    </p>
  </div>

    </section>
    </>
  )
}

export default Section1