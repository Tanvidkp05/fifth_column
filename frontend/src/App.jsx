import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

import { Banner } from "./components/homePage/banner/Banner";
import CardsHomepage from "./components/cards/CardsHomepage";
import TextArea from "./components/textArea/TextArea";
import Video from "./components/homePage/video/Video";
import OurProjects from "./components/homePage/ourProjects/OurProjects";
import OurTeam from "./components/homePage/ourTeam/OurTeam";
import LatestNews from "./components/homePage/latestNews/LatestNews";
import ArchInfo from "./components/works/architecture/ArchInfo";
import Contact from "./components/contact/contactForm/Contact";

import About from "./components/about/About";
import Works from "./components/works/Works";
import Portfolio from "./components/portfolio/Portfolio";
import Front from "./components/homePage/Front";

const HomePage = () => {
  return (
    <>
      <Banner />
      <TextArea />
      <CardsHomepage />
      <Video />
      <OurProjects />
      <OurTeam />
      <LatestNews />
    </>
  );
};

const Layout = () => {
  const location = useLocation();
  const isFrontPage = location.pathname === "/";

  return (
    <>
      {!isFrontPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Front />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/works" element={<Works />} />
        <Route path="/works/info" element={<ArchInfo />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {!isFrontPage && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};

export default App;
