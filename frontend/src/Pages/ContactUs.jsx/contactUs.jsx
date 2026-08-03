import { FiCalendar, FiMail, FiMapPin, FiMessageSquare, FiPhone, FiSend, FiWatch } from "react-icons/fi";
import { Navbar } from "../../Components/Navbar/navbar";
import "./contactUs.css";
import { useState } from "react";
import { submitFeedBack } from "../../ApiCalls/api_call";

export const ContactUs = () => {
    let [feedBack, setFeedBack] = useState({
        name: "",
        email: "",
        category: "",
        subject: "",
        message: ""
    });
    let [loading, setLoading] = useState(false);
    let [message, setMessage] = useState({
        text: null,
        type: null
    });

    const handleChange = (e) => {
        let name = e.target.name;
        let value = e.target.value;
        setFeedBack((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!feedBack.category) {
            setMessage({
                text: 'Please fill all the fields first',
                type: "error"
            });
            return;
        }

        submitFeedBack(feedBack, setFeedBack, setMessage, setLoading);
    }

    return (
        <>
            <Navbar />
            <section className="contactPage">
                <div className="contactHero">
                    <h1>Contact & Feedback</h1>
                    <p>
                        Have an idea, found a bug, or want to request a new feature?
                        We'd love to hear from you. Every message helps us improve
                        PastPapers Pro for students.
                    </p>
                </div>
                <div className="contactContainer">
                    {/* Left Side */}
                    <div className="contactInfo">
                        <h2>Get In Touch</h2>
                        <p>
                            We welcome your feedback, suggestions, and feature
                            requests. Our team reviews every submission carefully.
                        </p>
                        <div className="infoCard">
                            <FiCalendar />
                            <div>
                                <h4>Response Time</h4>
                                <span>Within 24 - 48 Hours</span>
                            </div>
                        </div>
                        <div className="infoCard">
                            <FiMapPin />
                            <div>
                                <h4>Availability</h4>
                                <span>Monday - Friday</span>
                            </div>
                        </div>
                        <div className="feedbackBox">
                            <FiMessageSquare />
                            <div>
                                <h3>What can you send?</h3>
                                <ul>
                                    <li>Feature Requests</li>
                                    <li>Suggestions</li>
                                    <li>Bug Reports</li>
                                    <li>Improvement Ideas</li>
                                    <li>General Feedback</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    {/* Right Side */}
                    <form className="contactForm" onSubmit={handleSubmit}>
                        <h2>Send Feedback</h2>
                        <div className="inputGroup">
                            <label>Full Name</label>
                            <input
                                name="name"
                                value={feedBack.name}
                                type="text"
                                placeholder="Enter your full name"
                                onChange={(e) => handleChange(e)}
                                required
                            />
                        </div>
                        <div className="inputGroup">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={feedBack.email}
                                placeholder="Enter your email"
                                onChange={(e) => handleChange(e)}
                                required
                            />
                        </div>
                        <div className="inputGroup">
                            <label>Category</label>
                            <select name="category" value={feedBack.category} onChange={(e) => handleChange(e)}>
                                <option value="">
                                    Select Category
                                </option>
                                <option value="suggestion">
                                    Suggestion
                                </option>
                                <option value="feature request">
                                    Feature Request
                                </option>
                                <option value="bug report">
                                    Bug Report
                                </option>
                                <option value="improvment">
                                    Improvement
                                </option>
                                <option value="question">
                                    Question
                                </option>
                                <option value="other">
                                    Other
                                </option>
                            </select>
                        </div>
                        <div className="inputGroup">
                            <label>Subject</label>
                            <input
                                name="subject"
                                value={feedBack.subject}
                                type="text"
                                onChange={(e) => handleChange(e)}
                                placeholder="Subject"
                                required
                            />
                        </div>
                        <div className="inputGroup">
                            <label>Message</label>
                            <textarea
                                name="message"
                                value={feedBack.message}
                                rows="7"
                                placeholder="Write your feedback here..."
                                onChange={(e) => handleChange(e)}
                                required
                            ></textarea>
                        </div>
                        {
                            (message.text)
                                ?
                                <p className={`messagePara ${message.type === "error" ? "error" : "success"}`}>
                                    {message.text}
                                </p>
                                :
                                <></>
                        }
                        <button type="submit" className="sendBtn" disabled={loading}>
                            <FiSend />
                            Send Feedback
                        </button>
                    </form>
                </div>
            </section>
        </>
    );
};