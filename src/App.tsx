import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { ExperienceServices } from "./components/sections/ExperienceServices";
import { Contact } from "./components/sections/Contact";
import { Writing } from "./components/sections/Writing";
import { CaseStudyPage } from "./components/pages/CaseStudyPage";
import { Footer } from "./components/Footer";

const queryClient = new QueryClient();

export default function App() {
  const caseStudyMatch = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen overflow-x-hidden">
          {caseStudyMatch ? (
            <CaseStudyPage slug={caseStudyMatch[1]} />
          ) : (
            <>
              <Navbar />
              <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <ExperienceServices />
                <Writing />
                <Contact />
              </main>
              <Footer />
            </>
          )}
        </div>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
