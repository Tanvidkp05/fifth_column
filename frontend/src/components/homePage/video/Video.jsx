import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dayImg from "../../../assets/video/day-img.jpg";
import nightImg from "../../../assets/video/night-img.png";
import "../../../assets/cssFiles/Video.css";

gsap.registerPlugin(ScrollTrigger);

const Video = () => {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const designRef = useRef(null);
  const dreamRef = useRef(null);
  const playRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => "+=" + window.innerHeight,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          // markers: true
        },
      });

      tl.to(leftRef.current, { x: "-100%", ease: "none" }, 0)
        .to(rightRef.current, { x: "100%", ease: "none" }, 0)
        .to(designRef.current, { x: "70%", ease: "none" }, 0)
        .to(dreamRef.current, { x: "-70%", ease: "none" }, 0)
        // .to(playRef.current, { scale: 0.8, opacity: 0.5, ease: "none" }, 0);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={containerRef} className="video-section">
        <div
          className="video-bg"
          style={{ backgroundImage: `url(${nightImg})` }}
        />

        <div className="video-split">
          <div
            ref={leftRef}
            className="video-half video-half-left"
            style={{ backgroundImage: `url(${dayImg})` }}
          />
          <div
            ref={rightRef}
            className="video-half video-half-right"
            style={{ backgroundImage: `url(${dayImg})` }}
          />
        </div>
        <div className="video-overlay">
          <div ref={designRef} className="overlay-text">Designing</div>

          <button
            // ref={playRef}
            className="btn btn-outline-light rounded-circle d-flex justify-content-center align-items-center play-btn"
            data-bs-toggle="modal"
            data-bs-target="#videoModal"
            
          >
            ▶
          </button>

          <div ref={dreamRef} className="overlay-text">Dreams</div>
        </div>
      </section>

      <div
        className="modal fade"
        id="videoModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content bg-dark">
            <div className="modal-body p-0">
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/2HK5SosvPRg?autoplay=1"
                title="YouTube video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Video;