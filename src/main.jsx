import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// import './index.css';
import App from './App.jsx';
// import AppCategories from './components/AppCategories.jsx';

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <App />
    {/* <AppCategories /> */}
  </StrictMode>
);



// main.jsx
// import React from "react";
// import ReactDOM from "react-dom/client";
// import AppSlideShow from "./AppSlideShow";
// import "./index.css";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <React.StrictMode>
//     <AppSlideShow />
//   </React.StrictMode>
// );
