// import { useState } from 'react';
import React, { useEffect, useState } from "react";

// import './Assets/index.css';
// import './index.css';
import Navbar from './components/NavBar.jsx';
import AppSlideshow from './components/AppSlideshow';
import AppArticles from './components/AppArticles';
import AppCategories from './components/AppCategories';
// import Contents from './components/Contents';
import AppBandeauInfo from './components/AppBandeauInfo';
import AppPubArticles from './components/AppPubArticles';
import AppPubBandeau from './components/AppPubBandeau';
import AppPubSite from './components/AppPubSite';
import AppNewsLettre from './components/AppNewsLettre';
import Footer from './components/Footer';



function App() {
  return (
    <div className="App">
      <Navbar/>
      <AppSlideshow/>
      <AppArticles/>
      <AppCategories/>
      {/* <Contents/> */}
      <AppBandeauInfo/>
      <AppPubArticles/>
      {/* <AppPubBandeau/> */}
      <AppPubSite/>
      <AppNewsLettre/>
      <Footer/>
    </div>
  );
}

export default App;
