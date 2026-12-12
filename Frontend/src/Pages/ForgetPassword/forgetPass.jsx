import { FiCheckCircle, FiEye, FiEyeOff, FiHash, FiLock, FiMail, FiShield } from "react-icons/fi";
import "./forgetPass.css";
import { useState } from "react";
import { resetPassword, verifyEmailForPassRecvry } from "../../ApiCalls/api_call";
import { Navbar } from "../../Components/Navbar/navbar";

export const ForgetPass = () => {
    let [formData, setFormdata] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        otp: ""
    });
    let [message, setMessage] = useState({
        message: null,
        type: null
    });
    let [otpSent, setOtpsent] = useState(null);
    let [showPassword, setShowPassword] = useState(false);
    let [showConfirmPassword, setShowConfirmPassword] = useState(false);
    let [submitting, setSubmitting] = useState(false);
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
        if (!otpSent) {
            setSubmitting(true);
            verifyEmailForPassRecvry(setOtpsent, setMessage, formData.email)
                .finally(() => setSubmitting(false));
        } else {
            if (!formData.email || !formData.otp || !formData.password || !formData.confirmPassword) {
                setMessage({
                    message: "Please fill all the fields.",
                    type: "error"
                });
                return;
            }

            if (formData.password !== formData.confirmPassword) {
                setMessage({
                    message: "Password and confirm password should match.",
                    type: "error"
                });
                return;
            }
            setSubmitting(true);
            resetPassword(setMessage, formData)
                .finally(() => setSubmitting(false));
        }
    }


    return (
        <>
            <header>
                <Navbar />
            </header>
            <section className="resetPasswordSection">
                <div className="resetPasswordCard">
                    <div className="resetPasswordIcon">
                        <FiLock />
                    </div>
                    <h1>
                        Reset Your Password
                    </h1>
                    <p className="resetPasswordSubtitle">
                        {(otpSent) ?
                            "Enter the OTP sent to your email along with your new password to securely reset your account password."
                            :
                            "Enter your registered email address to receive a OTP for password recovery."
                        }

                    </p>
                    <form
                        onSubmit={(e) => handleSubmit(e)}
                        className="resetPasswordForm"
                    >
                        <div className="resetInputGroup">
                            <label>Registered Email</label>
                            <div className="resetInput">
                                <FiMail />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={(e) => handleChange(e)}
                                    required
                                />
                            </div>
                        </div>
                        {/* OTP */}
                        {(otpSent) ?
                            <>
                                <div className="resetInputGroup">
                                    <label>OTP Code</label>
                                    <div className="resetInput">
                                        <FiHash />
                                        <input
                                            type="text"
                                            name="otp"
                                            placeholder="Enter 6-digit otpSent"
                                            value={formData.otp}
                                            onChange={(e) => handleChange(e)}
                                            maxLength={6}
                                            required
                                        />
                                    </div>
                                </div>
                                {/* New Password */}
                                <div className="resetInputGroup">
                                    <label>New Password</label>
                                    <div className="resetInput">
                                        <FiLock />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            placeholder="Enter new password"
                                            value={formData.password}
                                            onChange={(e) => handleChange(e)}
                                            required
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
                                {/* Confirm Password */}
                                <div className="resetInputGroup">
                                    <label>Confirm Password</label>
                                    <div className="resetInput">
                                        <FiShield />
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            placeholder="Confirm new password"
                                            value={formData.confirmPassword}
                                            onChange={(e) => handleChange(e)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                                            title={showConfirmPassword ? "Hide password" : "Show password"}
                                        >
                                            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                                        </button>
                                    </div>
                                </div>
                            </>
                            :
                            <></>
                        }
                        {message.message && (
                            <p
                                className={`resetMessage ${message.type}`}
                            >
                                {message.message}
                            </p>
                        )}
                        <button
                            type="submit"
                            className="resetPasswordBtn"
                            disabled={submitting}
                        >
                            {
                                (submitting)
                                    ?
                                    <>Please wait...</>
                                    :
                                    (otpSent)
                                        ?
                                        <>
                                            <FiCheckCircle />
                                            Reset Password
                                        </>
                                        :
                                        <>
                                            <FiMail />
                                            Send OTP
                                        </>
                            }
                        </button>
                    </form>
                </div>
            </section>
        </>
    )
}