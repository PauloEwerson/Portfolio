import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter 
      options={{
        strings: [
          "UiPath RPA",
          "Python",
          "APIs REST",
          "Machine Learning",
          "JavaScript",
          "React",
          "SQL",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
