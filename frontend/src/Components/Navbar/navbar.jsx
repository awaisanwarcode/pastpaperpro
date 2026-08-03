import React, { useContext, useEffect } from "react";
import "./navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { logoutCall } from "../../ApiCalls/api_call";
import { appContext } from "../../Context/context";
export const Navbar = () => {
    let [showMenu, setShowMenu] = useState(false);
    let { isLoggedIn, setIsLoggedIn } = useContext(appContext);
    const navigate = useNavigate();
    return (
        <nav className="navbar">
            <div className="logo">
                <a href="/">PastPapers Pro</a>
            </div>

            <ul className={showMenu ? "nav-links active" : "nav-links"}>
                <li><a href="/">Home</a></li>
                <li><a href="/pastpapers">Past Papers</a></li>
                <li><a href="/contribute">Contribute</a></li>
                <li><a href="/contact-us">Contact Us</a></li>
                {
                    (isLoggedIn)
                        ?
                        <li>
                            <button className="accountChange-nav-btn" onClick={() => navigate('/change-account')}>Change Account</button>
                            <button className="logout-nav-btn" onClick={(e) => logoutCall(setIsLoggedIn)}>Log out</button>
                        </li>
                        :
                        <>
                            <li><button className="login-nav-btn" onClick={() => navigate('/auth/login')}>Login</button></li>
                            <li><button className="register-nav-btn" onClick={() => navigate('/auth/register')}>Register</button></li>
                        </>
                }
            </ul>

            <div
                className="hamburger"
                onClick={() => setShowMenu(!showMenu)}
            >
                {showMenu ? "✕" : "☰"}
            </div>
        </nav>
    )
}