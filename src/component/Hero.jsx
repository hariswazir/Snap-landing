import React from "react";
import "./Hero.css";
import heroImg from "../assets/image-hero-desktop.png";
import databizSvg from "../assets/client-databiz.svg";
import audioophileSvg from "../assets/client-audiophile.svg";
import meetSvg from "../assets/client-meet.svg";
import makerSvg from "../assets/client-maker.svg";

function Hero() {
  const clientLogos = [
    { src: databizSvg, alt: "Databiz" },
    { src: audioophileSvg, alt: "Audioophile" },
    { src: meetSvg, alt: "Meet" },
    { src: makerSvg, alt: "Maker" },
  ];

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Make remote work</h1>
          <p>
            Get your team in sync, no matter your location. Streamline
            processes, create team rituals, and watch productivity soar.
          </p>
          <button className="hero-btn">Learn more</button>
        <div className="client-logos">
          {clientLogos.map((logo, index) => (
            <img key={index} src={logo.src} alt={logo.alt} />
          ))}
        </div>
          </div>
      </div>

      <div className="hero-img">
        <img src={heroImg} alt="Hero-img" />
      </div>
    </section>
  );
}

export default Hero;
