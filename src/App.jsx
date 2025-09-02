import { useState } from "react";

import Header from "./Compo/Header";
import Navbar from "./Compo/Navbar";
import About from "./Compo/About";
import Contact from "./Compo/Contact";
import Footer from "./Compo/Footer";

function App() {
  return (
    <>
      <div>
        <Header />
        <Navbar />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
