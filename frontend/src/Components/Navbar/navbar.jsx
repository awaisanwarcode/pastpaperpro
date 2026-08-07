import React, { useContext, useEffect } from "react";
import "./navbar.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logoutCall } from "../../ApiCalls/api_call";
import { appContext } from "../../Context/context";
export const Navbar = () => {
    let [showMenu, setShowMenu] = useState(false);
    let { isLoggedIn, setIsLoggedIn } = useContext(appContext);
    const navigate = useNavigate();
    return (
        <nav className="navbar">
            <div className="logo">
                <Link onClick={() => setShowMenu(false)} to="/">PastPapers Pro</Link>
            </div>

            <ul className={showMenu ? "nav-links active" : "nav-links"}>
                <li><Link onClick={() => setShowMenu(false)} to="/">Home</Link></li>
                <li><Link onClick={() => setShowMenu(false)} to="/pastpapers">Past Papers</Link></li>
                <li><Link onClick={() => setShowMenu(false)} to="/contribute">Contribute</Link></li>
                <li><Link onClick={() => setShowMenu(false)} to="/contact-us">Contact Us</Link></li>
                {
                    (isLoggedIn)
                        ?
                        <li>
                            <button className="accountChange-nav-btn" onClick={() => { navigate('/change-account'); setShowMenu(false) }}>Change Account</button>
                            <button className="logout-nav-btn" onClick={(e) => { logoutCall(setIsLoggedIn); setShowMenu(false) }}>Log out</button>
                        </li>
                        :
                        <>
                            <li><button className="login-nav-btn" onClick={() => { navigate('/auth/login'); setShowMenu(false) }}>Login</button></li>
                            <li><button className="register-nav-btn" onClick={() => { navigate('/auth/register'); setShowMenu(false) }}>Register</button></li>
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