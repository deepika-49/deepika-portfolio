function Hero() {
    return (
    <section className="container py-5">
        <div className="row align-items-center min-vh-100">
        {/* LEFT SIDE */}
        <div className="col-lg-7">
            <h1
                className="display-4 fw-bold"
                style={{ color: "#111" }}
            >
                Hi, I'm Deepika 👋
            </h1>
            <h2 className="text-primary mt-3">
                Full Stack Developer | AI & ML Enthusiast
            </h2>
            <p className="lead mt-4 text-secondary">
                Computer Science Engineer passionate about building
                responsive web applications using React, JavaScript,
                and modern technologies. I enjoy creating user-friendly
                solutions and exploring Artificial Intelligence.
            </p>
          {/* BUTTONS */}
            <div className="mt-4">
                <a
                    href="/Pilli_Deepika_Resume_13062026.pdf"
                    className="btn btn-primary btn-lg me-3"
                    download
                    >
                    Download Resume
                </a>
                <a
                    href="#projects"
                    className="btn btn-outline-dark btn-lg"
                    >
                    View Projects
                </a>
        </div>
        </div>
        {/* RIGHT SIDE IMAGE */}
        <div className="col-lg-5 text-center mt-5 mt-lg-0">
            <img
                src="/deepikapic2.jpeg"
                alt="Deepika Profile"
                className="img-fluid rounded-circle shadow"
                style={{
                width: "320px",
                height: "320px",
                objectFit: "cover"
                }}
            />
        </div>
    </div>
    </section>
);
}
export default Hero;