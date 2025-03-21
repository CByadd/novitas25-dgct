import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./../styles/Hero.css";

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );

    gsap.fromTo(
      textRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  return (
    <div className="hero-section" ref={heroRef}>
      <div className="background-elements">
        <div className="floating-blob blob1"></div>
        <div className="floating-blob blob2"></div>
        <div className="floating-blob blob3"></div>
        <div className="grid-lines"></div>
        <div className="glow-ring"></div>
      </div>
      <div className="hero-content">
        <div className="heronav">
          <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1742519485/dgct-logo-3_hwfy26.png" alt="logo" srcset="" />
          <span>
            <h2>DHIRAJLAL GANDHI COLLEGE OF TECHNOLOGY (AUTONOMOUS)</h2>
            <h2 className="cse">DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING</h2>
            {/* <p>ACCREDITED BY NAAC APPROVED BY AICTE & AFFILIATED TO ANNA UNIVERSITY, CHENNAI RECOGNIZED BY UGC UNDER SECTION 20(F) OF UGC ACT 1956</p> */}
          </span>
        </div>

        <div className="heropara">

<span>
  <img src="/WhatsApp_Image_2025-03-19_at_11.27.33_4047af97-removebg-preview.png" alt="logo" />
</span>

<h1>NATIONAL LEVEL TECHNICAL SYMPOSIUM</h1>
<h4 className="slate">Slated to be on 29-03-2025</h4>
<div className="reglink">
<h4 className="scan">Scan The Qrcode For Registration</h4>
<img src="https://res.cloudinary.com/djakdhxoi/image/upload/v1742381023/WhatsApp_Image_2025-03-19_at_16.11.22_57030e54_fuhdlm.jpg" alt="qr code" className="qrcode" />
<h4>or <br/></h4>
{/* <p>https://forms.gle/U3dCYYSZQH2j4oT96</p> */}
<button className="register-btn" onClick={() => window.open("https://forms.gle/U3dCYYSZQH2j4oT96", "_blank")}>
      Register
    </button>
</div>
        </div>
        {/* <h1 ref={textRef}>NOVITAS'25</h1>
        <p>A national level technical symposium will be conducted by Department of Computer science and Engineering,Dhirajlal Gandhi College of Technology, Salem.</p>
        <button className="glow-button">Register Now</button> */}
      </div>
    </div>
  );
};

export default Hero;
