import React,{useEffect,useRef,useState} from "react"
import "../styles/Home.css"
import profile from "../assets/profile.jpeg"
import {Link} from "react-router-dom"
export default function Home(){
  const vantaRef=useRef(null)
  const [vantaEffect,setVantaEffect]=useState(null)
  useEffect(()=>{
   if(!vantaEffect && window.VANTA && window.THREE && vantaRef.current ){
    const effect=window.VANTA.BIRDS({
  el: vantaRef.current,
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color1: 0xeadfdf
})
setVantaEffect(effect)
   }
  return()=>{
    if(vantaEffect)vantaEffect.destory()
  }
 },[vantaEffect])
  return(
    <>
     <div ref={vantaRef} className="home-vanta">
      <div className="home-container">
       <div className="text-section">
        <h1>Hello👋, I'm <span className="highlight">Akshitha</span> </h1>
        <h2>fullStack devloper|MERN technology</h2>
        <p>I build responsive, modern, and user-friendly web applications using React, JavaScript, Node.js, Express.js, and MongoDB. I enjoy solving real-world problems through clean code and continuous learning.</p>
         <Link to="/resume" className="resume-button">View Resume</Link>
       </div>
       <div className="image-section">
        <img src={profile} alt="profile-img"/>
       </div>
       </div>
     </div>
    </>
  )
}
