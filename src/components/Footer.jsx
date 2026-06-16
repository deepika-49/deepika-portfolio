function Footer() {
    return (
        <footer className="bg-dark text-white py-3">
            <div className="container text-center">
                <h5 className="fw-bold mb-2">
                    Deepika Portfolio
                </h5>
                <div className="mb-2">
                    <a
                        href="https://github.com/deepika-49"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-decoration-none mx-2"
                    >
                        GitHub
                    </a>
                    <span>|</span>
                    <a
                        href="https://www.linkedin.com/in/deepika-pilli-4422b736b/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-decoration-none mx-2"
                    >
                        LinkedIn
                    </a>
                    <span>|</span>
                    <a
                        href="mailto:pillideepika534@gmail.com"
                        className="text-white text-decoration-none mx-2"
                    >
                        Email
                    </a>
                </div>
                <p className="mb-0 small">
                    © 2026 Deepika. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
export default Footer;