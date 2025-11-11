import './App.css';
import About from './Components/About';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Project from './Components/Project';
import Resume from './Components/Resume';
import Service from './Components/Service';
import ScrollToTopButton from './Components/ScrollToTopButton'; // 🡅 Add this import

function App() {
  return (
    <>
      {/* Fixed Navbar at top */}
      <Navbar />

      {/* Main page sections */}
      <Home />
      <About />
      <Service />
      <Resume />
      <Project />
      <Contact />
      <Footer />

      {/* Scroll to Top Arrow Button */}
      <ScrollToTopButton /> {/* 🡅 Appears when scrolled down */}
    </>
  );
}

export default App;
