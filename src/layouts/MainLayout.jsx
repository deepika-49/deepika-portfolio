import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function MainLayout({ children }) {
    return (
        <div className="d-flex flex-column min-vh-100">
        {/* Navbar */}
        <Navbar />
        {/* Page Content */}
        <main className="flex-grow-1" style={{ paddingTop: "70px" }}>
            {children}
        </main>
        {/* Footer */}
        <Footer />
        </div>
);
}

export default MainLayout;