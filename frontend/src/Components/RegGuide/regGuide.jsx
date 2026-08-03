import "./regGuide.css";
import { Navbar } from "../Navbar/navbar";
import { FiArrowLeft, FiBookOpen, FiStar, FiUploadCloud, FiUsers, FiGitPullRequest } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
export const RegGuide = () => {
    const navigate = useNavigate();
    return (
        <>
            <Navbar />
            <section className="regGuidePage">
                <div className="regGuideContainer">
                    <div className="regGuideHeader">
                        <h1>Registration Guide</h1>
                        <p>
                            Everything you need to know before creating your PastPapers Pro account,
                            including roles, account types, and how the platform works.
                        </p>
                    </div>
                    <div className="regGuideGrid">
                        <div className="roleBox">
                            <FiBookOpen className="regGuideIcon" />
                            <h2>Student</h2>
                            <p>
                                Designed for students who want quick and easy
                                access to university past papers.
                            </p>
                            <ul>
                                <li>Browse past papers.</li>
                                <li>Search by subject or department.</li>
                                <li>Preview papers before downloading.</li>
                                <li>Download papers based on your account type.</li>
                            </ul>
                        </div>
                        <div className="roleBox">
                            <FiUploadCloud className="regGuideIcon" />
                            <h2>Contributor</h2>
                            <p>
                                Help thousands of students by uploading quality
                                past papers to the platform.
                            </p>
                            <ul>
                                <li>Upload new past papers.</li>
                                <li>Edit your uploaded papers.</li>
                                <li>Manage your contributions.</li>
                                <li>Support the student community.</li>
                            </ul>
                        </div>
                        <div className="accountTypeBox">
                            <FiUsers className="regGuideIcon" />
                            <h2>Free Account</h2>
                            <p>
                                Perfect for getting started with the platform.
                            </p>
                            <ul>
                                <li>Download up to 10 papers.</li>
                                <li>Access standard features.</li>
                                <li>No AI-powered explanations.</li>
                                <li>Can upgrade anytime.</li>
                            </ul>
                        </div>
                        <div className="accountTypeBox">
                            <FiStar className="regGuideIcon" />
                            <h2>Premium Account</h2>
                            <p>
                                Unlock every premium feature for the best
                                learning experience.
                            </p>
                            <ul>
                                <li>Unlimited paper downloads.</li>
                                <li>AI-powered question explanations.</li>
                                <li>Priority access to premium features.</li>
                                <li>Best experience for serious learners.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="roleBox workfolwBox">
                        <FiGitPullRequest className="regGuideIcon" />
                        <h2>Platform Workflow</h2>
                        <p>
                            Here's how PastPapers Pro works from registration to accessing and contributing quality study resources.
                        </p>
                        <ul>
                            <li>Create an account and select your <strong>Role</strong> and <strong>Account Type</strong>.</li>
                            <li>Verify your email address.</li>
                            <li>All account registrations are reviewed by the administration before access to the platform is granted.</li>
                            <li>Contributors can upload, edit, and manage their past papers after signing in.</li>
                            <li>Every uploaded paper is reviewed by the administration before being published.</li>
                            <li>Once approved, papers become available for students to browse, filter, preview, and download.</li>
                            <li>Verified Premium users can unlock AI-powered explanations and unlimited downloads.</li>
                        </ul>
                    </div>
                    <div className="roleBottom">
                        <button
                            onClick={() => navigate("/auth/register")}
                            className="backBtn"
                        >
                            <FiArrowLeft />
                            Back to Registration
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};