import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useScrollRevealText = (ref) => {
  useEffect(() => {
    if (!ref.current) return;

    const letters = ref.current.querySelectorAll(".char");

    gsap.fromTo(
      letters,
      { color: "#9e9e9e" },
      {
        color: "#000",
        stagger: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          end: "bottom 50%",
          scrub: true,
        },
      }
    );
  }, [ref]);
};

export default useScrollRevealText;
