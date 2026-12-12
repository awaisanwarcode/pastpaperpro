import { useContext, useState } from "react";
import "./register.css";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Navbar } from "../../Components/Navbar/navbar";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { userRegisteration, verifyUserEmail } from "../../ApiCalls/api_call";
import { appContext } from "../../Context/context";

export const Register = () => {
  const navigate = useNavigate();
  let [otp, setOtp] = useState(null);
  let [message, setMessage] = useState({
    message: null,
    type: null
  });
  let { setIsLoggedIn, setRole } = useContext(appContext);
  let [showPassword, setShowPassword] = useState(false);
  let [showConfirmPassword, setShowConfirmPassword] = useState(false);
  let [submitting, setSubmitting] = useState(false);
  let [formData, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ""
  });

  // ==================================
  // Socail login redirected params 
  // ==================================
  let [searchParams] = useSearchParams();
  let sLoginUsername = searchParams.get("name");
  let sLoginUseremail = searchParams.get("email");

  // ==========================
  // Handle Change Function
  // ==========================
  const handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setFormdata((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // ==========================
  // Handle Submit Function
  // ==========================
  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!formData.role) {
      setMessage({
        message: "Please select your role.",
        type: "error"
      });
      return;
    }
    let regData = new FormData();
    regData.append("name", (sLoginUsername) ? sLoginUsername : formData.name);
    regData.append("email", (sLoginUseremail) ? sLoginUseremail : formData.email);
    regData.append("password", formData.password);
    regData.append("confirmPassword", formData.confirmPassword);
    regData.append("role", formData.role);
    if (otp) {
      regData.append("otp", otp);
    }
    setSubmitting(true);
    if (!otp) {
      userRegisteration(regData, setOtp, setMessage)
        .finally(() => setSubmitting(false));
    } else {
      verifyUserEmail(regData, navigate, setMessage, setIsLoggedIn, setRole)
        .finally(() => setSubmitting(false));
    }
  }
  return (
    <>
      <Navbar />
      <section className="registerSec">
        <div className="register-left">
          <h1>Join PastPapers Pro</h1>
          <p>
            Create your account to explore thousands of university
            past papers, upload your own resources, and become a
            contributor to help students prepare smarter.
          </p>
          <button
            onClick={() => navigate("/")}
            className="goBackBtn"
          >
            Go Back
          </button>
        </div>
        <div className="register-card">
          <h2>Create Account</h2>
          <p className="card-subtitle">
            Fill in the details below to create your account.<br />
            <a
              onClick={() => navigate("/reg/guide")}
              style={{ color: "#2563eb", fontWeight: "700", cursor: "pointer", marginTop: "4px" }}
            >
              View the Registration Guide
            </a>
          </p>
          <form onSubmit={(e) => handleSubmit(e)}>
            <div className="input-group">
              <label>Full Name</label>
              <input
                value={(sLoginUsername) ? sLoginUsername : formData.name}
                name="name"
                readOnly={(otp) ? true : false}
                onChange={(e) => handleChange(e)}
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input
                value={(sLoginUseremail) ? sLoginUseremail : formData.email}
                name="email"
                onChange={(e) => handleChange(e)}
                type="email"
                placeholder="Enter your email"
                readOnly={(otp) ? true : false}
                required
              />
            </div>
            <div className="input-group">
              <label>Role</label>
              <select
                value={formData.role}
                name="role"
                onChange={(e) => handleChange(e)}
                disabled={(otp) ? true : false}
              >
                <option value={null}>--Role--</option>
                <option value={"student"}>Student</option>
                <option value={"contributor"}>Contributer</option>
              </select>
            </div>
            <div className="input-group">
              <label>Password</label>
              <div className="password-input">
                <input
                  value={formData.password}
                  name="password"
                  onChange={(e) => handleChange(e)}
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  readOnly={(otp) ? true : false}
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
            <div className="input-group">
              <label>Confirm Password</label>
              <div className="password-input">
                <input
                  value={formData.confirmPassword}
                  name="confirmPassword"
                  onChange={(e) => handleChange(e)}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  readOnly={(otp) ? true : false}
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
            {
              (otp) ?
                <div className="input-group">
                  <label>Enter OTP:</label>
                  <input
                    onChange={(e) => setOtp(e.target.value)}
                    type="text"
                    placeholder="Enter the OTP."
                    required
                  />
                </div>
                :
                <></>
            }
            {
              (message.message)
                ?
                <p className={`messagePara ${message.type === "error" ? "error" : "success"}`}>
                  {message.message}
                </p>
                :
                <></>
            }
            <button
              type="submit"
              className="register-btn"
              disabled={submitting}
            >
              {submitting ? "Please wait..." : ((!otp) ? "Verify Email" : "Create Account")}
            </button>
          </form>
          <p className="login-text">
            Already have an account?
            <Link to="/auth/login"> Login</Link>
          </p>
        </div>
      </section>
    </>
  );
};
