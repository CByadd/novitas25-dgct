import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import symposiumData from "./../data/data.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import './../styles/landing.css';
import Hero from "../layouts/Hero.jsx";
import { motion } from "framer-motion";
import Footer from "../layouts/Footer.jsx";

gsap.registerPlugin(ScrollTrigger);

const pageVariants = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.4 } }
};

const Landing = () => {
  const navigate = useNavigate();
  const eventRefs = useRef([]); // Store refs for event boxes

  // Separate events into technical & non-technical
  const technicalEvents = symposiumData.filter(event => event.event === "Technical");
  const nonTechnicalEvents = symposiumData.filter(event => event.event === "Non-Technical");
  const Workshop = symposiumData.filter(event => event.event === "Workshop");
  const Vision = symposiumData.filter(event => event.event === "vision");

  useEffect(() => {
    // Animate event boxes when they come into view
    eventRefs.current.forEach((box, index) => {
      gsap.fromTo(
        box,
        { opacity: 0, y: 50, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: box,
            start: "top 80%", // Start animation when the top of the box reaches 80% of viewport
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

 

  return (
    <motion.div  variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit">
      <div className="herosection">
        <Hero />
      </div>

      {/* Technical Events Section */}
      {technicalEvents.length > 0 && (
        <div className="EventSection">
          <h1 className="event-heading">Technical Events</h1>
          <div className="EventdetailBox">
            {technicalEvents.map((event, index) => (
              <div
                key={event.id}
                className="eventBox"
                ref={el => (eventRefs.current[index] = el)}
                onClick={() => navigate(`/event/${event.id}`)}
              >
                <img src={event.img} alt={event.title} />
                <div className="overlay"></div>
                <span className="titlebo">
                  <h2>{event.title}</h2>
                  <p>{event.description}</p>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Non-Technical Events Section */}
      {nonTechnicalEvents.length > 0 && (
        <div className="EventSection">
          <h1 className="event-heading">Non-Technical Events</h1>
          <div className="EventdetailBox">
            {nonTechnicalEvents.map((event, index) => (
              <div
                key={event.id}
                className="eventBox"
                ref={el => (eventRefs.current[technicalEvents.length + index] = el)}
                onClick={() => navigate(`/event/${event.id}`)}
              >
                <img src={event.img} alt={event.title} />
                <div className="overlay"></div>
                <span className="titlebo">
                  <h2>{event.title}</h2>
                  <p>{event.description}</p>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}



      <div className="workshop">
      <div className="EventSection">
          <h1 className="event-heading">WORKSHOP</h1>
          <div className="EventdetailBox">
            {Workshop.map((event, index) => (
              <div
                key={event.id}
                className="eventBox"
                ref={el => (eventRefs.current[technicalEvents.length + index] = el)}
                onClick={() => navigate(`/event/${event.id}`)}
              >
                <img src={event.img} alt={event.title} />
                <div className="overlay"></div>
                <span className="titlebo">
                  <h2>{event.title}</h2>
                  <p>{event.description}</p>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="credits">
      <div className="EventSection">
          <h1 className="event-heading">Our Visionary Leaders</h1>
          <div className="EventdetailBoxz">
            {Vision.map((event, index) => (
            
            <div className="visioncon">
              
              <span className="titlebol">
                  <h2>{event.title}</h2>
                  <p>{event.pos}</p>
                </span>
            </div>
            
            ))}
          </div>
        </div>
      <div className="EventSection">
          <h1 className="event-heading">Convenor</h1>
          <div className="EventdetailBoxz">
          
            
            <div className="visioncon">
              
              <span className="titlebol">
                  <h2>Dr. J.VAIJAYANTHIMALA</h2>
                  <p>HOD|CSE</p>
                </span>
            </div>
            
           
          </div>
        </div>
      <div className="EventSection">
          <h1 className="event-heading">Staff-Coordinators</h1>
          <div className="EventdetailBoxz">
          
            
            <div className="visioncon">
              
              <span className="titlebol">
                  <h2>Ms.J.MAHESWARI,AP/CSE</h2>
                  <p>Contact: 9150509038</p>
                </span>
              <span className="titlebol">
                  <h2>Ms.P.VIMALA,AP/CSE</h2>
                  <p>Contact: 9789511939</p>
                </span>
            </div>
            
           
          </div>
        </div>
      <div className="EventSection">
          <h1 className="event-heading">STUDENT-COORDINATORS
          </h1>
          <div className="EventdetailBoxz">
          
            
            <div className="visioncon">
              
            <span className="titlebol">
                  <h2>Mr.JANAA,IV CSE</h2>
                  <p>Contact: 8124419496
                  </p>
                </span>
              <span className="titlebol">
                  <h2>Mr.ABUBAKKAR SIDDIQ,IV CSE</h2>
                  <p>Contact: 9789511939</p>
                </span>
            </div>
            
           
          </div>
        </div>
      </div>

      <Footer/>
    </motion.div>
  );
};

export default Landing;
