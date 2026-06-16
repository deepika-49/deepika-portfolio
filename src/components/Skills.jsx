import skillsData from "../data/skills";
function Skills() {
    return (
        <section id="skills" className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bolder display-5 text-dark">
                    My Skills
                </h2>
                <div
                    className="mx-auto bg-primary"
                    style={{
                        width: "60px",
                        height: "4px"
                    }}
                ></div>
            </div>
            <div className="row g-4">
                {skillsData.map((category, index) => (
                    <div className="col-lg-6" key={index}>
                        <div className="card border-0 shadow h-100 rounded-4">
                            <div className="card-body p-4">
                                <h4 className="fw-bold mb-4">
                                    <span className="me-2">
                                        {category.icon}
                                    </span>
                                    {category.title}
                                </h4>
                                <div>
                                    {category.skills.map((skill, i) => (
                                        <span
                                            key={i}
                                            className="badge bg-dark px-3 py-2 me-2 mb-2"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default Skills;