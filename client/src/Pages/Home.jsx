import React from "react";
import Hero from "../Components/Hero";
import HotSelling from "../Components/HotSelling";
import Trending from "../Components/Trending";
import Services from "../Components/Services";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <HotSelling></HotSelling>
      <Trending></Trending>
      <Services></Services>
    </div>
  );
};

export default Home;
