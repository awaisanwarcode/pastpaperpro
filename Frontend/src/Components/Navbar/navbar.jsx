import React, { useContext, useEffect, useRef } from "react";
import "./navbar.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { FiChevronDown, FiGrid, FiLogOut, FiUser } from "react-icons/fi";
import { logoutCall } from "../../ApiCalls/api_call";
import { appContext } from "../../Context/context";
export const Navbar = () => {
    let [showMenu, setShowMenu] = useState(false);
    let [showProfileMenu, setShowProfileMenu] = useState(false);
    let { isLoggedIn, setIsLoggedIn, role, setRole } = useContext(appContext);
    const navigate = useNavigate();
    const profileMenuRef = useRef(null);

    const dashboardPath =
        (role === "superadmin")
            ? "/auth/super-Admin"
            : (role === "contributor")
                ? "/contribute"
                : null;

    const canChangeAccount =
        (role !== "superadmin");

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
                setShowProfileMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const goTo = (path) => {
        navigate(path);
        setShowMenu(false);
        setShowProfileMenu(false);
    }

    return (
        <nav className="navbar">
            <div className="logo">
                <Link onClick={() => setShowMenu(false)} to="/">PastPapers Pro</Link>
            </div>

            <ul className={showMenu ? "nav-links active" : "nav-links"}>
                <li><Link onClick={() => setShowMenu(false)} to="/">Home</Link></li>
                <li><Link onClick={() => setShowMenu(false)} to="/pastpapers">Past Papers</Link></li>
                <li><Link onClick={() => setShowMenu(false)} to="/contact-us">Contact Us</Link></li>
                {
                    (isLoggedIn)
                        ?
                        <li className="profile-menu" ref={profileMenuRef}>
                            <button
                                className={showProfileMenu ? "profile-btn open" : "profile-btn"}
                                onClick={() => setShowProfileMenu((prev) => !prev)}
                                title="Profile"
                            >
                                <FaUserCircle />
                                <FiChevronDown />
                            </button>
                            {
                                (showProfileMenu)
                                    ?
                                    <div className="profile-dropdown">
                                        {
                                            (dashboardPath)
                                                ?
                                                <button onClick={() => goTo(dashboardPath)}>
                                                    <FiGrid />
                                                    Dashboard
                                                </button>
                                                :
                                                <></>
                                        }
                                        {
                                            (canChangeAccount)
                                                ?
                                                <button onClick={() => goTo("/change-account")}>
                                                    <FiUser />
                                                    Change Account
                                                </button>
                                                :
                                                <></>
                                        }
                                        <button
                                            className="profile-logout"
                                            onClick={() => { logoutCall(setIsLoggedIn, setRole); setShowMenu(false); setShowProfileMenu(false); }}
                                        >
                                            <FiLogOut />
                                            Logout
                                        </button>
                                    </div>
                                    :
                                    <></>
                            }
                        </li>
                        :
                        <>
                            <li><button className="login-nav-btn" onClick={() => goTo('/auth/login')}>Login</button></li>
                            <li><button className="register-nav-btn" onClick={() => goTo('/auth/register')}>Register</button></li>
                        </>
                }
            </ul>

            <div
                className="hamburger"
                onClick={() => { setShowMenu(!showMenu); setShowProfileMenu(false); }}
            >
                {showMenu ? "✕" : "☰"}
            </div>
        </nav>
    )
}
