import { useEffect, useState } from "react";
import "./SA_check.css";
import { SA_Home } from "./sub_pages/Home/sa_home.jsx";
import { Papers } from "./sub_pages/Papers/papers.jsx";
import { Navbar } from "../../Components/Navbar/navbar.jsx";
import { FaUserShield } from "react-icons/fa";
import { verifySupAdmin } from "../../ApiCalls/api_call.jsx";
import { useNavigate } from "react-router-dom";
import { FiFileText, FiHome, FiPlusCircle, FiUser } from "react-icons/fi";
import { Accounts } from "./sub_pages/Accounts/accounts.jsx";


export const SA_Check = () => {
    let [superAdmin, setSuperAdmin] = useState(false);
    let [content, setContent] = useState(null);
    let [subPage, setSubPage] = useState(null);
    let [Message, setMessage] = useState({
        text: null,
        type: null
    });

    if (subPage === "Home") content = <SA_Home />
    if (subPage === "Accounts") content = <Accounts />
    if (subPage === "Papers") content = <Papers />

    const navigate = useNavigate();

    useEffect(() => {
        verifySupAdmin(setMessage, setSubPage, navigate);
    }, []);

    return (
        <>
            <header>
                <Navbar />
            </header>
            <main>
                {
                    (subPage) ?
                        <section className="dashboardPage">

                            {/* ================= SIDEBAR ================= */}

                            <aside className="dashboardSidebar" style={{top : "0px"}}>

                                <button
                                    className={`${(subPage == "Home") ? "sidebarIcon active" : "sidebarIcon"}`}
                                    title="Dashboard"
                                    name="home"
                                    onClick={(e) => { setSubPage("Home") }}
                                >
                                    <FiHome />
                                </button>

                                <button
                                    title="All Papers"
                                    className={`${(subPage == "Papers") ? "sidebarIcon active" : "sidebarIcon"}`}
                                    onClick={(e) => { setSubPage("Papers") }}
                                >
                                    <FiFileText />
                                </button>

                                <button
                                    title="Accounts"
                                    className={`${(subPage == "Accounts") ? "sidebarIcon active" : "sidebarIcon"}`}
                                    onClick={(e) => { setSubPage("Accounts") }}
                                >
                                    <FiUser />
                                </button>
                            </aside>

                            {/* ================= MAIN ================= */}

                            <section className="dashboardContent">
                                {(content)
                                    ?
                                    content
                                    :
                                    <></>
                                }
                            </section>

                        </section>
                        :
                        (!subPage)
                            ?
                            <div className="saAccessContainer">
                                {Message.text ? (
                                    <div className="saAccessCard">
                                        <div className="saAccessIcon">
                                            <FaUserShield />
                                        </div>
                                        <h2>
                                            Access Denied
                                        </h2>
                                        <p className={Message.type}>
                                            {Message.text}
                                        </p>
                                        <button
                                            className="saAccessBtn"
                                            onClick={() => window.location.href = "/"}
                                        >
                                            Back to Home
                                        </button>
                                    </div>
                                ) : (
                                    <div className="saLoader">
                                        <div className="loaderCircle"></div>
                                        <h3>Verifying Access...</h3>
                                        <p>Please wait while we verify your account.</p>
                                    </div>
                                )}
                            </div>
                            :
                            content
                }
            </main>
        </>
    )
}