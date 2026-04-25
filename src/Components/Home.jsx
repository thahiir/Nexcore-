import React from 'react'
import Nav_section from './Nav_section'
import Section1 from './Section1'
import Productcards from './Productcards'
import Hero from './Hero'
import Banner from './Banner'
import Footersection from './Footersection'
import Brand from './Brand'
import { useState,useEffect} from "react";
import './home.css'
import Offers from './Offers'
import { useCart } from '../CartContext'
function Home() {
    const { showPopup, popupMsg } = useCart();

  const[show,setShow]=useState(false);
  useEffect(()=>{
    setShow(true);
  },[]);
  return (
        <>
        <div className={show ? "pageshow":"page"}>
    <Nav_section/>
    <Section1/>
    <Offers/>
    <Productcards/>
    <Hero/>
    <Banner/>
    <Brand/>
    <Footersection/>
    {showPopup && <div className="popup">{popupMsg}</div>}
    </div>
    </>
  )
}

export default Home