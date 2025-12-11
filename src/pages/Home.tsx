import React from 'react';
import HeroSection from '../components/HeroSection';
import Introduction from '../components/Introduction';
import PopularMenu from '../components/PopularMenu';
import GallerySlider from '../components/GallerySlider';

const Home = () => {
  return (
    <>
      <HeroSection />
      <Introduction />
      <PopularMenu />
      <GallerySlider />
    </>
  );
};

export default Home;