import React from "react";
import Navbar from "./homepage-components/Navbar";
import SearchBox from "./homepage-components/SearchBox";
import HeroSection from "./homepage-components/HeroSection";
import InfoBox from "./homepage-components/InfoBox";
import Shadows from "./homepage-components/Shadows";
import "./css/HomePage.css";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <div className="wrapper bg-testgreen">
        <SearchBox />
        <HeroSection />
        <InfoBox />
        <Shadows />
      </div>
    </>
  );
};

export default HomePage;
