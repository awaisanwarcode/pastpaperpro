import "./notFound.css";
import { FiAlertTriangle, FiHome } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../../Components/Navbar/navbar";

export const NotFound = () => {

    const navigate = useNavigate();

    return (
        <>
            <Navbar />

            <section className="notFoundPage">

                <div className="notFoundCard">

                    <div className="notFoundIcon">
                        <FiAlertTriangle />
                    </div>

                    <h1>404</h1>

                    <h2>Page Not Found</h2>

                    <p>
                        Sorry, the page you are looking for doesn't exist,
                        may have been moved, or the URL is incorrect.
                    </p>

                    <button
                        className="homeBtn"
                        onClick={() => navigate("/")}
                    >
                        <FiHome />
                        Back to Home
                    </button>

                </div>

            </section>
        </>
    );
};