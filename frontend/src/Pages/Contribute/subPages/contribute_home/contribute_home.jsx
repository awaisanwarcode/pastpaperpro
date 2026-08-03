import "./contribute_home.css";
import { FiUpload } from "react-icons/fi";

export const Contribute_home = ({ setSubPage, contributor_name }) => {
    return (
        <section className="welcomeSection">
            <div>
                <p className="welcomeBadge">
                    Contributor Dashboard
                </p>
                <h1>
                    Welcome Back,
                    <span> {contributor_name}</span>
                </h1>
                <p>
                    Manage your uploaded papers, track your uploaded papers,
                    monitor your contribution statistics, and help thousands
                    of students prepare smarter with quality study resources.
                </p>
            </div>
            <button
                className="uploadPaperBtn"
                onClick={() => setSubPage("contributionForm")}
            >
                <FiUpload />
                Upload New Paper
            </button>
        </section>
    );
};