import React, { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

async function initializeParticles(engine) {
  await loadSlim(engine);
}

function Particle() {
  const options = useMemo(
    () => ({
      detectRetina: true,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
        },
        modes: {
          push: {
            quantity: 1,
          },
        },
      },
      particles: {
        links: {
          enable: false,
          opacity: 0.03,
        },
        move: {
          direction: "right",
          enable: true,
          speed: 0.05,
        },
        number: {
          density: {
            enable: true,
          },
          value: 160,
        },
        opacity: {
          animation: {
            enable: true,
            minimumValue: 0.05,
            speed: 1,
          },
        },
        size: {
          value: 1,
        },
      },
    }),
    []
  );

  return (
    <ParticlesProvider init={initializeParticles}>
      <Particles id="tsparticles" options={options} />
    </ParticlesProvider>
  );
}

export default Particle;
