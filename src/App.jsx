
// import "./output.css";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import  Hero  from "./components/Hero.jsx";

import OurListings from "./components/OurListings.jsx";

function App() {
  return (
    <div className="w-full min-h-screen "
    >
      <Hero/>
      <About/>
      <OurListings/>
      <Contact/>
      <Footer/>
      
    </div>
  );
}

export default App;
