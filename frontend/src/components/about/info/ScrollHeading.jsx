import React, { useRef } from "react";
import useScrollRevealText from "../../../utils/useScrollRevealText";

const ScrollHeading = ({ text }) => {
  const textRef = useRef(null);
  useScrollRevealText(textRef);

  return (
    <p ref={textRef} className="">
      {text.split(" ").map((word, i) => (
        <span key={i} className="word">
          {word.split("").map((char, j) => (
            <span key={j} className="char">{char}</span>
          ))}
          &nbsp;
        </span>
      ))}
    </p>
  );
};

export default ScrollHeading;