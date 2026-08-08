import React, { useContext, useState } from "react";
import "./register.css";
import { FiCopy } from "react-icons/fi";
import { Navbar } from "../../Components/Navbar/navbar";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { userRegisteration, verifyUserEmail } from "../../ApiCalls/api_call";
import { appContext } from "../../Context/context";
import { FaCheck } from "react-icons/fa";

export const Register = () => {
  const navigate = useNavigate();
  let [otp, setOtp] = useState(null);
  let [message, setMessage] = useState({
    message: null,
    type: null
  });
  let { isLoggedIn, setIsLoggedIn } = useContext(appContext);
  let [formData, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    accountType: "",
    img: ""
  });
  let [showImg, setShowImg] = useState(null);
  let [textCopied, setTextCopied] = useState(false);

  // ==================================
  // Socail login redirected params 
  // ==================================
  let [searchParams, setSearchparams] = useSearchParams();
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
    if (!formData.role || !formData.accountType) {
      setMessage({
        message: `Please select your ${(!formData.role) ? "role" : "account type"}.`,
        type: "error"
      });
      return;
    }
    if (formData.accountType === "premium" && !showImg) {
      setMessage({
        message: "Please upload your payment screenshot for premium account.",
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
    regData.append("accountType", formData.accountType);
    if (formData.accountType === "premium") {
      regData.append("img", showImg);
    }
    if (otp) {
      regData.append("otp", otp);
    }
    if (!otp) {
      userRegisteration(regData, setOtp, setMessage);
    } else {
      verifyUserEmail(regData, navigate, setMessage, setIsLoggedIn);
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
                readOnly={(otp) ? true : false}
              >
                <option value={null}>--Role--</option>
                <option value={"student"}>Student</option>
                <option value={"contributor"}>Contributer</option>
              </select>
            </div>
            <div className="input-group">
              <label>Account Type</label>
              <select
                value={formData.accountType}
                name="accountType"
                onChange={(e) => handleChange(e)}
                readOnly={(otp) ? true : false}
              >
                <option value={null}>--Account Type--</option>
                <option value={"free"}>Free</option>
                <option value={"premium"}>Premium</option>
              </select>
            </div>
            {
              (formData.accountType === "premium")
                ?
                <div className="input-group">
                  <label>Payment Screen Shot</label>
                  <div className="imageCont">
                    <label className="paymentImgLabel" htmlFor="imgInp">
                      {
                        (showImg) ?
                          <img src={URL.createObjectURL(showImg)} alt="Payment Screenshot" />
                          :
                          <>
                            <span id="addImgCircle">+</span>
                            <p className="premiumFee">
                              Premium Plan Fee: <strong>Rs. 300 per year</strong>
                            </p>
                            <p className="uploadHint">
                              Upload your payment screenshot to continue
                            </p>
                          </>
                      }
                    </label>
                    <input id="imgInp" onChange={(e) => { setShowImg(e.target.files[0]) }} type="file" readOnly={(otp) ? true : false}></input>
                  </div>
                  <label>Account No.</label>
                  <div className="paymentDetailsCont">
                    <span>
                      <h3>EasyPaisa <p onClick={async (e) => { await navigator.clipboard.writeText("03180551260"); setTextCopied(true); }} className="copyBtn"><FiCopy /></p></h3>
                      <p className="accountNo"><b>Account No : </b> 03180551260</p>
                      {
                        (textCopied)
                          ?
                          <p className="copiedPara">Copied!</p>
                          :
                          <></>
                      }
                    </span>
                  </div>
                </div>
                :
                <></>
            }
            <div className="input-group">
              <label>Password</label>
              <input
                value={formData.password}
                name="password"
                onChange={(e) => handleChange(e)}
                type="password"
                placeholder="Create a password"
                required
                readOnly={(otp) ? true : false}
              />
            </div>
            <div className="input-group">
              <label>Confirm Password</label>
              <input
                value={formData.confirmPassword}
                name="confirmPassword"
                onChange={(e) => handleChange(e)}
                type="password"
                placeholder="Confirm your password"
                required
                readOnly={(otp) ? true : false}
              />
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
            >
              {(!otp) ? "Verify Email" : "Create Account"}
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