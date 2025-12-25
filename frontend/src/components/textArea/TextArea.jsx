import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../assets/cssFiles/TextArea.css";

gsap.registerPlugin(ScrollTrigger);

const TextArea = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const letters = textRef.current.querySelectorAll(".char");

    gsap.fromTo(
      letters,
      { color: "#9e9e9e" }, 
      {
        color: "#000",       
        stagger: 0.04,       
        ease: "none",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 50%",
          scrub: true,
        },
      }
    );
  }, []);

  const text =
    "Fifth Column is a multidisciplinary design studio based in Vadodara. The studio specialises in Architectural Design, Interior Design and Urban scale projects, offering design consultation at varied scales under a single roof.";

  return (
    <section className="w-100 wid-small py-1 my-5 fw-semibold px-4">
      <p className="text-center text-muted mb-4 textcustom">
        We empower visionaries <br />
        to design, build, and grow their ideas into reality
      </p>

      <p
        ref={textRef}
        className="text-center fw-semibold mx-auto textSubheading"
      >
        {text.split(" ").map((word, i) => (
          <span key={i} className="word">
            {word.split("").map((char, j) => (
              <span key={j} className="char">{char}</span>
            ))}
            &nbsp;
          </span>
        ))}
      </p>
    </section>
  );
};

export default TextArea;