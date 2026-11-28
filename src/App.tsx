
import { useEffect } from "react";
import ThemeSwitcher from "./components/ui/ThemeSwitcher";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import NewsSection from "./components/sections/NewsSection";
import PrioritiesSection from "./components/sections/PrioritiesSection";
import ContactSection from "./components/sections/ContactSection";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import { useAuth } from "./auth/AuthProvider";

import { siteConfig } from "./data/siteConfig";


function App() {
  const { candidate, tagline } = siteConfig;
  const { user, loading } = useAuth();

  useEffect(() => {
    document.title = siteConfig.siteTitle;
  
    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    );
  
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }
  
    descriptionTag.setAttribute(
      "content",
      siteConfig.siteDescription
    );
  }, []);

  if (window.location.pathname === "/login") {
    return <LoginPage />;
  }

  if (window.location.pathname === "/dashboard") {
    if (loading) {
      return <div style={{ padding: "40px" }}>Loading dashboard...</div>;
    }
  
    if (!user) {
      return <LoginPage />;
    }
  
    return <DashboardPage />;
  }
  
  if (window.location.pathname === "/login") {
    return <LoginPage />;
  }

  return (
    <main className="preview-page">
      <ThemeSwitcher />

      <Header
        candidateName={candidate.name}
        tagline={tagline}
      />

      <HeroSection candidate={candidate} />
      <AboutSection candidate={candidate} />
      <NewsSection updates={siteConfig.updates} />

      <PrioritiesSection priorities={siteConfig.priorities} />
      <ContactSection contact={siteConfig.contact} />

      <Footer
        candidate={candidate}
        contact={siteConfig.contact}
        socialLinks={siteConfig.socialLinks}
      />
    </main>
  );
}

export default App;
