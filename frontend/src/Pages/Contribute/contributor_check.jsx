import { useState } from "react";
import "./contributor_check.css";
import { Navbar } from "../../Components/Navbar/navbar";
import {
    FiHome,
    FiFileText,
    FiPlusCircle,
    FiShield,
    FiLogIn,
} from "react-icons/fi";
import { useEffect } from "react";
import { verifyContributorAccess } from "../../ApiCalls/api_call";
import { useNavigate } from "react-router-dom";
import { Contributions } from "./subPages/Contributions/contributions";
import { ContributionForm } from "./subPages/contributionForm/contributionForm";
import { Contribute_home } from "./subPages/contribute_home/contribute_home";

export const ContributorCheck = () => {
    let [subPage, setSubPage] = useState(null);
    let [content, setContent] = useState(null);
    let [contName, setContName] = useState("Contributor");
    let [message, setMessage] = useState({
        message: null,
        type: null
    });
    const navigate = useNavigate();
    useEffect(() => {
        verifyContributorAccess(setMessage, setSubPage, setContName);
    }, []);

    if (subPage === "contributions") content = <Contributions setSubPage={setSubPage} />
    if (subPage === "contributionForm") content = <ContributionForm />
    if (subPage === "Home") content = <Contribute_home setSubPage={setSubPage} contributor_name={contName} />

    return (
        <>
            <Navbar />
            {
                (subPage)
                    ?
                    <section className="dashboardPage">

                        {/* ================= SIDEBAR ================= */}

                        <aside className="dashboardSidebar">

                            <button
                                className={`${(subPage == "Home") ? "sidebarIcon active" : "sidebarIcon"}`}
                                title="Dashboard"
                                name="home"
                                onClick={(e) => { setSubPage("Home") }}
                            >
                                <FiHome />
                            </button>

                            <button
                                title="My Contributions"
                                name="contributions"
                                className={`${(subPage == "contributions") ? "sidebarIcon active" : "sidebarIcon"}`}
                                onClick={(e) => { setSubPage("contributions") }}
                            >
                                <FiFileText />
                            </button>

                            <button
                                title="Upload Paper"
                                name="contributionForm"
                                className={`${(subPage == "contributionForm") ? "sidebarIcon active" : "sidebarIcon"}`}
                                onClick={(e) => { setSubPage("contributionForm") }}
                            >
                                <FiPlusCircle />
                            </button>
                        </aside>

                        {/* ================= MAIN ================= */}

                        <main className="dashboardContent">
                            {(content)
                                ?
                                content
                                :
                                <></>
                            }
                        </main>

                    </section>
                    :
                    <section className="verifyContributorSection">

                        <div className="verifyCard">

                            <div className="verifyIcon">
                                <FiShield />
                            </div>

                            <h1>
                                Verify Your Identity
                            </h1>

                            <p className="verifySubtitle">
                                This page is accessible only to verified contributors.
                                Please verify your identity before continuing.
                            </p>

                            <div className="verifyDiv">
                                {message.message && (

                                    <p
                                        className={`verifyMessage ${message.type}`}
                                    >
                                        {message.message}
                                    </p>

                                )}

                                <button
                                    onClick={() => navigate("/auth/login")}
                                    type="submit"
                                    className="verifyBtn"
                                >

                                    <FiLogIn />

                                    Verify Identity

                                </button>

                            </div>

                        </div>

                    </section>
            }
        </>
    );
};