function ProjectCard({ project }) {
    return (
        <div className="col-md-6 col-lg-4">
            <div className="card border-0 shadow h-100 rounded-4">
                <div className="card-body d-flex flex-column p-4">
                    <h5 className="card-title fw-bold text-dark">
                        {project.title}
                    </h5>
                    <p className="card-text text-muted mt-2">
                        {project.description}
                    </p>
                    <div className="mb-3 mt-2">
                        {project.tech.map((tech, index) => (
                            <span
                                key={index}
                                className="badge bg-primary rounded-pill me-2 mb-2 px-3 py-2"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                    <a
                        href={project.link}
                        className="btn btn-dark mt-auto rounded-pill"
                    >
                        View Project
                    </a>
                </div>
            </div>
        </div>
    );
}
export default ProjectCard;