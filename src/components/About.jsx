function About() {
    return (
        <section id="about" className="container py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bolder display-5"
                style={{color: "#000"}}>
                    About Me
                </h2>
                <div
                    className="mx-auto bg-primary"
                    style={{
                        width: "60px",
                        height: "4px"
                    }}
                ></div>
            </div>
            <div className="row align-items-center">
                <div className="col-lg-8 mx-auto">
                    <p className="lead text-center">
                        I am a <strong>Computer Science Engineering student </strong>
                        specializing in Artificial Intelligence and Machine Learning.
                        I am passionate about building responsive web applications
                        and solving real-world problems using technology.
                    </p>
                    <p className="lead text-center">
                        Currently, I am enhancing my
                        <strong> Full Stack Development </strong>
                        skills by working with React, JavaScript, HTML, CSS and
                        modern web technologies. I also have experience in Python,
                        Data Analysis and Machine Learning fundamentals.
                    </p>
                </div>
            </div>
            <div className="row mt-5 text-center">
                <div className="col-md-4">
                    <h3 className="fw-bold text-primary">5+</h3>
                    <p>Technologies Learned</p>
                </div>
                <div className="col-md-4">
                    <h3 className="fw-bold text-primary">5+</h3>
                    <p>Projects Built</p>
                </div>
                <div className="col-md-4">
                    <h3 className="fw-bold text-primary">100%</h3>
                    <p>Learning Mindset</p>
                </div>
            </div>
        </section>
    );
}
export default About;