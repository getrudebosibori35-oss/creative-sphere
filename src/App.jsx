import { useProjects } from "./hooks/useProjects";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import "./App.css";

function App() {
  const {
    projects,
    searchTerm,
    setSearchTerm,
    addProject
  } = useProjects();

  const filteredProjects = projects.filter((project) => {
    const search = searchTerm.toLowerCase();

    return (
      project.title.toLowerCase().includes(search) ||
      project.category.toLowerCase().includes(search) ||
      project.description.toLowerCase().includes(search)
    );
  });

  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero">
          <p className="hero-label">CREATIVE AGENCY & DESIGN STUDIO</p>

          <h1>We create digital experiences</h1>

          <p className="hero-description">
            We bring ideas to life through creative design,
            innovative technology and meaningful experiences.
          </p>

          <a href="#projects" className="hero-button">
            Explore Our Projects →
          </a>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-label">OUR PORTFOLIO</p>
              <h2>Explore Our Projects</h2>
              <p>Discover some of the work we are proud of.</p>
            </div>

            <span className="project-count">
              {filteredProjects.length} Projects
            </span>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <ProjectList projects={filteredProjects} />
        </section>

        <section className="add-section" id="add-project">
          <div className="section-heading">
            <div>
              <p className="section-label">GROW OUR PORTFOLIO</p>
              <h2>Add a New Project</h2>
              <p>Showcase your latest creative work.</p>
            </div>
          </div>

          <ProjectForm onAddProject={addProject} />
        </section>
      </main>

      <footer>
        <p>© 2026 creativesphere. All rights reserved.</p>
        <p>Designed with creativity.</p>
      </footer>
    </div>
  );
}

export default App;
