import "./regGuide.css";
import { Navbar } from "../Navbar/navbar";
import { FiArrowLeft, FiBookOpen, FiUploadCloud, FiGitPullRequest } from "react-icons/fi";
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
                            including roles and how the platform works.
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
                                <li>Download papers for free.</li>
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
                                <li>Upload 1 image (one-sided), 2 images (two-sided), or a single PDF.</li>
                                <li>Images can be up to 10 MB each; a PDF can be up to 20 MB.</li>
                                <li>Edit your uploaded papers.</li>
                                <li>Manage your contributions.</li>
                                <li>Support the student community.</li>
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
                            <li>Create an account and select your <strong>Role</strong> (Student or Contributor).</li>
                            <li>Verify your email address with the OTP sent to your inbox.</li>
                            <li>Your account is activated automatically as soon as your email is verified.</li>
                            <li>Only verified accounts can sign in; the super admin can mark an account unverified, which blocks access until it is verified again.</li>
                            <li>Contributors can upload, edit, and manage their past papers after signing in.</li>
                            <li>Papers can be uploaded as JPG, JPEG, or PNG images (one or two images) or as a single PDF.</li>
                            <li>Uploaded papers are published immediately and become available for students to browse, filter, preview, and download.</li>
                            <li>The super admin is notified by email whenever a new paper is uploaded.</li>
                            <li>All verified users can access AI-powered explanations and unlimited downloads for free.</li>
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