import experience from "../data/experience";
function Experience() {
    return (
        <section id="experience" className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bolder display-5 text-dark">
                    Experience & Training
                </h2>
                <div
                    className="mx-auto bg-primary"
                    style={{
                        width: "60px",
                        height: "4px"
                    }}
                ></div>
            </div>
            <div className="row">
                {
                    experience.map((item, index) => (
                        <div
                            className="col-12 mb-4"
                            key={index}
                        >
                            <div className="card border-0 shadow rounded-4">
                                <div className="card-body p-4">
                                    <h4 className="fw-bold text-primary">
                                        {item.role}
                                    </h4>
                                    <h6 className="fw-bold">
                                        {item.company}
                                    </h6>
                                    <small className="text-muted">
                                        {item.duration}
                                    </small>
                                    <p className="mt-3 text-muted">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </section>
    );
}
export default Experience;