import React, { useContext } from "react";
import "./login.css";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Navbar } from "../../Components/Navbar/navbar";
import { Link, useNavigate } from "react-router-dom";
import { loginCall } from "../../ApiCalls/api_call";
import { useState } from "react";
import { appContext } from "../../Context/context";

export const Login = () => {
    const navigate = useNavigate();
    let { isLoggedIn, setIsLoggedIn, setRole } = useContext(appContext);
    let [fromData, setFormdata] = useState({
        email: "",
        password: ""
    });
    let [message, setMessage] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get("error") === "unverified") {
            return {
                message: "Your account is not verified. Please contact the administrator.",
                type: "error"
            };
        }
        return {
            message: null,
            type: null
        };
    });
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const handleChange = (e) => {
        let name = e.target.name;
        let value = e.target.value;
        setFormdata((prev) => ({
            ...prev,
            [name]: value
        }));
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        loginCall(fromData, setMessage, navigate, setIsLoggedIn, setRole)
            .finally(() => setSubmitting(false));
        setFormdata({
            email: "",
            password: ""
        });
    }
    return (
        <>
            <Navbar />
            <section className="loginSec">
                <div className="login-left">
                    <h1>Welcome Back!</h1>
                    <p>
                        Sign in to access thousands of university past papers,
                        contribute your own resources, and help students prepare
                        smarter.
                    </p>
                    <button onClick={() => { navigate("/") }} className="goBackToHomeBtn">Go back</button>
                </div>
                <div className="login-card">
                    <h2>Login</h2>
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className="input-group">
                            <label>Email</label>
                            <input
                                value={fromData.email}
                                name="email"
                                onChange={(e) => handleChange(e)}
                                type="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <div className="password-input">
                                <input
                                    value={fromData.password}
                                    name="password"
                                    onChange={(e) => handleChange(e)}
                                    required
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    title={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FiEyeOff /> : <FiEye />}
                                </button>
                            </div>
                        </div>
                        <div>
                            <p className="forgot-password">
                                <Link to="/forgot-password">Forgot your password?</Link>
                            </p>
                        </div>
                        {
                            (message.message)
                                ?
                                <p className={`messagePara ${message.type === "error" ? "error" : "success"}`}>
                                    {message.message}
                                </p>
                                :
                                <></>
                        }
                        <button className="login-btn" disabled={submitting}>
                            {submitting ? "Logging in..." : "Login"}
                        </button>
                    </form>
                    <div className="divider">
                        <span>OR log in with</span>
                    </div>
                    <div className="social-login-btn-div">
                        <button className="google-btn" onClick={() => window.open(`${import.meta.env.VITE_API_URL}/auth/google`, "_self")}>
                            <FaGoogle />
                        </button>
                        <button className="github-btn" onClick={() => window.open(`${import.meta.env.VITE_API_URL}/auth/github`, "_self")}>
                            <FaGithub />
                        </button>
                    </div>
                    <p className="register-text">
                        Don't have an account?
                        <Link to="/auth/register"> Register</Link>
                    </p>
                    <p className="accountChange-text">
                        Want to <Link to="/change-account"> Change Account </Link>?
                    </p>
                </div>
            </section>
        </>
    );
};