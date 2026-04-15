import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Destinations from "../components/Destinations";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import FeaturedPackages from "../components/FeaturedPackages";
import CTA from "../components/CTA";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Landing() {
  return (
    <div>

      <Navbar />

      <Hero />

      {/* ABOUT */}
      <section id="about">
        <About />
      </section>

      {/* DESTINATIONS */}
      <section id="destinations">
        <Destinations />
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials">
        <Testimonials />
      </section>

      {/* PACKAGES */}
      <section id="packages">
        <FeaturedPackages />
      </section>

      {/* CTA */}
      <section id="cta">
        <CTA />
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter">
        <Newsletter />
      </section>

      <Footer />

    </div>
  );
}

export default Landing;