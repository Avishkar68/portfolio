import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Particles from "./components/Particles";
import Footer from "./components/Footer";
import Hero from "./pages/Hero/Hero";
import Services from "./pages/Services/Services";
import Work from "./pages/Work/Work";
import Audience from "./pages/Audience/Audience";
import About from "./pages/About/About";
import Process from "./pages/Process/Process";
import Contact from "./pages/Contact/Contact";

function App() {
  const [selectedProjectType, setSelectedProjectType] = useState("Website");

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-bg font-sans text-ink">
        {/* Ambient monochrome star particle layer */}
        <Particles quantity={120} ease={90} staticity={45} color="#ffffff" />

        {/* 1. Navigation */}
        <Navbar />

        <main className="relative z-10">
          {/* 1. Hero */}
          <Hero />

          {/* 2. Services — How Can I Help You? */}
          <Services onSelectProjectType={setSelectedProjectType} />

          {/* 3. Selected Work */}
          <Work />

          {/* 4. Who I Work With */}
          <Audience onSelectProjectType={setSelectedProjectType} />

          {/* 5. About Me & Professional Experience (includes expandable Tech Skills & Recognition) */}
          <About />

          {/* 6. How It Works */}
          <Process />

          {/* 7. Contact */}
          <Contact selectedProjectType={selectedProjectType} />
        </main>

        {/* 8. Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
