import React from "react";
import Button from "./Button";
import "./Navbar.css";

const Navbar = () => {
          return (
                    <nav className="navbar">
                              <div className="navbar__logo">
                                        <img src="/public/pipe.jpg" alt="Logo" />
                                        <span className="navbar__title">THE ODIN PROJECT</span>
                              </div>
                              <ul className="navbar__links">
                                        <li><a href="#paths">All Paths</a></li>
                                        <li><a href="#about">About</a></li>
                                        <li><a href="#community">Community</a></li>
                                        <li><a href="#support">Support us</a></li>
                                        <li><a href="#signin">Sign in</a></li>
                              </ul>
                              <Button text="Get Started" className="primary" />
                    </nav>
          );
};

export default Navbar;
