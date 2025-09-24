import React from "react";
import Button from "./Button";
import "./Hero.css";

const Hero = () => {
          return (
                    <section className="hero">
                              <h1 className="hero__title">
                                        Your <span className="highlight">Career in Web Development</span> Starts Here
                              </h1>
                              <p className="hero__subtitle">
                                        Our full stack curriculum is free and supported by a passionate open source community.
                              </p>
                              <Button text="View Full Curriculum" className="secondary" />
                    </section>
          );
};

export default Hero;
