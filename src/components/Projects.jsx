import projects from "../data/projects";
import ProjectCard from "./ProjectCard";
function Projects() {
    return (
        <section id="projects" className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bolder display-5 text-dark">
                    My Projects
                </h2>
                <div
                    className="mx-auto bg-primary"
                    style={{
                        width: "60px",
                        height: "4px"
                    }}
                ></div>
                <p className="text-muted mt-3">
                    Some of my recent projects and applications
                </p>
            </div>
            <div className="row g-4">
                {
                    projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            project={project}
                        />
                    ))
                }
            </div>
        </section>
    );
}
export default Projects;