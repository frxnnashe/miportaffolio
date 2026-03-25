import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Feedbacks,
  Footer,
  Hero,
  Navbar,
  Tech,
  WhatsAppButton,
  Works,
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";
import { LanguageProvider } from "./i18n/LanguageContext";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="bg-primary relative z-0">
          <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
            <Navbar />
            <Hero />
          </div>
          <About />
          <Tech />
          <Works />
          <Feedbacks />
          <div className="relative z-0">
            <Contact />
            <StarsCanvas />
          </div>
          <Footer />
          <WhatsAppButton />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
