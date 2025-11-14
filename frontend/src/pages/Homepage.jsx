import React from "react";
import { Hero } from "../components/HomePage/Hero";
import Community from "../components/HomePage/Community";
import Testimonials from "../components/HomePage/Testimonials";
import Favorites from "../components/HomePage/Favorites";
import Category from "../components/HomePage/Category";
import Statistics from "../components/HomePage/Statistics";
import { BackToTop } from "../components/BackToTop";

const Homepage = () => {
  return (
    <div className="min-h-screen pt-24">
      <Hero />
      <Statistics />
      <Category />
      <Favorites />
      <Testimonials />
      <Community />
      <BackToTop />
    </div>
  );
};

export default Homepage;
