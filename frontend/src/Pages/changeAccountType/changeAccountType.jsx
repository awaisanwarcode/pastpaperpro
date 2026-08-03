import { Navbar } from "../../Components/Navbar/navbar";
import { FiArrowRight, FiCopy, FiUser } from "react-icons/fi";
import "./changeAccountType.css";
import { useState } from "react";
import { ChangeAccountTypeApi, getUserAccDetails, verifyEmailToChangeAccount } from "../../ApiCalls/api_call";
import { useEffect } from "react";

export const ChangeAccountType = () => {
    let [formData, setFormData] = useState({
        email: "",
        password: "",
        newRole: "",
        newAccountType: "",
        OTP: ""
    });
    let [OTPSent, setOTPSent] = useState(false);
    let [loading, setLoading] = useState(false);
    let [showImg, setShowImg] = useState(null);
    let [message, setMessage] = useState({
        text: null,
        type: null
    });
    let [accountData, setAccountData] = useState(null);

    useEffect(() => {
        getUserAccDetails(setAccountData, setMessage);
    }, []);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = (e) => {
        if (!formData.newAccountType || !formData.newRole) {
            return alert("Please all the required fields.")
        }

        if (formData.newAccountType === accountData.accountType && formData.newRole === accountData.role) {
            return alert("No changes detected.");
        }

        if (formData.newAccountType === "premium" && accountData.accountType === "free" && !showImg) {
            return alert("payment proof is mandatory");
        }

        let data = new FormData();
        data.append("newRole", formData.newRole)
        data.append("newAccountType", formData.newAccountType);
        if (OTPSent) {
            data.append("OTP", formData.OTP);
            data.append("img", showImg);
        }
        if (!OTPSent) {
            verifyEmailToChangeAccount(setLoading, setMessage, setOTPSent, formData);
        } else {
            ChangeAccountTypeApi(setLoading, setMessage, data)
        }
    }
    return (
        <>
            <Navbar />
            <section className="accountTypePage">
                <div className="accountTypeCard">
                    <h2>Change Account Type</h2>
                    <p className="accountTypeDescription">
                        Switch your account type according to your needs.
                        Your request will be reviewed before the changes are applied.
                    </p>
                    <div className="accountTypeGroup">
                        <label>Current Role</label>
                        <input
                            value={(accountData) ? accountData.role : ""}
                            type="text"
                            required
                            readOnly
                        />
                    </div>
                    <div className="accountTypeGroup">
                        <label>Current Account Type</label>
                        <input
                            value={(accountData) ? accountData.accountType : ""}
                            type="text"
                            required
                            readOnly
                        />
                    </div>
                    <div className="accountTypeGroup">
                        <label>Select New Role</label>
                        <select name="newRole" value={formData.newRole} onChange={handleChange}>
                            <option>Select Role</option>
                            <option value="student">
                                Student
                            </option>
                            <option value="contributor">
                                Contributor
                            </option>
                        </select>
                    </div>
                    <div className="accountTypeGroup">
                        <label>Select New Account Type</label>
                        <select name="newAccountType" value={formData.newAccountType} onChange={handleChange}>
                            <option>Select Account Type</option>
                            <option value="free">
                                Free
                            </option>
                            <option value="premium">
                                Premium
                            </option>
                        </select>
                    </div>
                    {
                        (formData.newAccountType === "premium" && accountData.accountType === "free")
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
                                                    <p>Click to upload payment screenshot</p>
                                                </>
                                        }
                                    </label>
                                    <input id="imgInp" onChange={(e) => { setShowImg(e.target.files[0]) }} type="file" readOnly={(OTPSent) ? true : false}></input>
                                </div>
                                <label>Account No.</label>
                                <div className="paymentDetailsCont">
                                    <span>
                                        <h3>EasyPaisa <p onClick={async (e) => { await navigator.clipboard.writeText("03173441884"); e.target.innerHTML = "" }}><FiCopy /></p></h3>
                                        <p><b>Account No : </b> 03173441884</p>
                                    </span>
                                    <span><h3>UPaisa <p onClick={async (e) => { await navigator.clipboard.writeText("03173441884"); e.target.innerHTML = "" }}><FiCopy /></p></h3>
                                        <p><b>Account No : </b> 03173441884</p>
                                    </span>
                                    <span><h3>JazzPaisa <p onClick={async (e) => { await navigator.clipboard.writeText("03173441884"); e.target.innerHTML = "" }}><FiCopy /></p></h3>
                                        <p><b>Account No : </b> 03173441884</p>
                                    </span>
                                    <span><h3>Bank Account <p onClick={async (e) => { await navigator.clipboard.writeText("03173441884001102"); e.target.innerHTML = "" }}><FiCopy /></p></h3>
                                        <p>03173441884001102</p>
                                    </span>
                                </div>
                            </div>
                            :
                            <></>
                    }
                    {
                        (OTPSent)
                            ?
                            < div className="accountTypeGroup">
                                <label>OTP</label>
                                <input
                                    name="OTP"
                                    value={formData.OTP}
                                    type="text"
                                    placeholder="Enter OTP sent to provided email."
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            :
                            <></>
                    }
                    {
                        (message.text)
                            ?
                            <p className={`messagePara ${message.type === "error" ? "error" : "success"}`}>
                                {message.text}
                            </p>
                            :
                            <></>
                    }
                    {/* Information */}
                    <div className="accountTypeInfo">
                        <h4>What changes?</h4>
                        <ul>
                            <li>
                                Student accounts can browse and download past papers.
                            </li>
                            <li>
                                Contributor accounts can upload, edit and manage papers.
                            </li>
                            <li>
                                Free accounts can download up to 10 papers and cannot access premium features.
                            </li>
                            <li>
                                Premium accounts have unlimited downloads and access to all premium features.
                            </li>
                        </ul>
                    </div>
                    <button className="accountTypeButton" disabled={loading} onClick={handleSubmit}>
                        {(OTPSent) ? "Change Account Type" : "Verify Email"}
                        <FiArrowRight />
                    </button>
                </div>
            </section >
        </>
    );
};