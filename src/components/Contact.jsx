function Contact() {
    return (
        <section id="contact" className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bolder display-5 text-dark">
                    Contact Me
                </h2>
                <div
                    className="mx-auto bg-primary"
                    style={{
                        width: "60px",
                        height: "4px"
                    }}
                ></div>
                <p className="text-muted mt-3">
                    Let's connect and build something amazing together.
                </p>
            </div>
            <div className="row g-4 align-items-center">
                {/* Contact Information */}
                <div className="col-lg-5">
                    <div className="p-4">
                        <h3 className="fw-bold">
                            Get In Touch
                        </h3>
                        <p className="text-muted mt-3">
                            I am open to internship opportunities,
                            collaborations and interesting projects.
                        </p>
                        <div className="mt-4">
                            <p>
                                📧
                                <strong className="ms-2">
                                    Email
                                </strong>
                                <br />
                                pillideepika534@gmail.com
                            </p>
                            <p>
                                🔗
                                <strong className="ms-2">
                                    LinkedIn
                                </strong>
                                <br />
                                https://www.linkedin.com/in/deepika-pilli-4422b736b/
                            </p>
                            <p>
                                💻
                                <strong className="ms-2">
                                    GitHub
                                </strong>
                                <br />
                                https://github.com/deepika-49
                            </p>
                        </div>
                    </div>
                </div>
                {/* Contact Form */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow rounded-4">
                        <div className="card-body p-4">
                            <form>
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="mb-3">
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Your Email"
                                    />
                                </div>
                                <div className="mb-3">
                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        placeholder="Your Message"
                                    ></textarea>
                                </div>
                                <button
                                    className="btn btn-dark px-4 rounded-pill"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Contact;