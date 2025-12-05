import NavBar from "./components/ui/NavBar";
import Banner from "./components/ui/Banner";
import TechStackSection from "./components/ui/TechStackSection";
import ProjectsSection from "./components/ui/ProjectsSection";
import ContactSection from "./components/ui/ContactSection"; // <- импорт контактов

function App() {
  return (
    <>
      <main className="w-full m-0 p-0">
        {/* Banner Section */}
        <div className="flex flex-col pt-20 h-screen w-full bg-[url('/genichirou.jpg')] bg-cover bg-top relative">
          <div className="absolute inset-0 bg-black/20 z-0" />
          <NavBar />
          <Banner />
        </div>

        {/* Tech Stack Section */}
        <TechStackSection />

        {/* Projects Section */}
        <ProjectsSection />

        {/* Contact Section */}
        <ContactSection />
      </main>
    </>
  );
}

export default App;
