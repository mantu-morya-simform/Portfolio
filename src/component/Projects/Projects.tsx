import "./projects.css";
import projectsData from "../Data/projectsData.ts";

const Projects = () => {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div id="projects" className="projects__main">
      <div className="projects__head">
        <p className="projects__head__gray">PROJECTS</p>
      </div>

      <div className="projects__content">
        <div className="projects__featured">
          <h3 className="projects__subtitle">Featured Projects</h3>
          <div className="projects__grid">
            {featuredProjects.map((project) => (
              <div key={project.id} className="project__card featured">
                <div className="project__image">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project__info">
                  <h4 className="project__title">{project.title}</h4>
                  <p className="project__description">{project.description}</p>
                  <div className="project__tech">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech__tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project__links__parent">
                    <div className="project__links">
                      <a href={project.link} className="project__btn">
                        View Live
                      </a>
                      <a href={project.github} className="project__btn github">
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
