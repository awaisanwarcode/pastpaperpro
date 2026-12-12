import { Navbar } from "../../Components/Navbar/navbar";
import { FiArrowRight } from "react-icons/fi";
import "./changeAccountType.css";
import { useContext, useEffect, useState } from "react";
import { appContext } from "../../Context/context";
import { ChangeAccountTypeApi, getUserAccDetails, verifyEmailToChangeAccount } from "../../ApiCalls/api_call";

export const ChangeAccountType = () => {
    let { setRole } = useContext(appContext);
    let [formData, setFormData] = useState({
        newRole: "",
        OTP: ""
    });
    let [OTPSent, setOTPSent] = useState(false);
    let [loading, setLoading] = useState(false);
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
        e.preventDefault();
        if (!formData.newRole) {
            return alert("Please select your new role.");
        }

        if (accountData && formData.newRole === accountData.role) {
            return alert("No changes detected.");
        }

        let data = new FormData();
        data.append("newRole", formData.newRole);
        if (OTPSent) {
            data.append("OTP", formData.OTP);
        }
        if (!OTPSent) {
            verifyEmailToChangeAccount(setLoading, setMessage, setOTPSent, formData);
        } else {
            ChangeAccountTypeApi(setLoading, setMessage, data, setRole)
        }
    }
    return (
        <>
            <Navbar />
            <section className="accountTypePage">
                <div className="accountTypeCard">
                    <h2>Change Account Role</h2>
                    <p className="accountTypeDescription">
                        Switch between Student and Contributor roles.
                        Verify the change with the OTP sent to your email.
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
                        <label>Select New Role</label>
                        <select name="newRole" value={formData.newRole} onChange={handleChange}>
                            <option value="">Select Role</option>
                            <option value="student">
                                Student
                            </option>
                            <option value="contributor">
                                Contributor
                            </option>
                        </select>
                    </div>
                    {
                        (OTPSent)
                            ?
                            <div className="accountTypeGroup">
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
                                Student accounts can browse, preview and download past papers.
                            </li>
                            <li>
                                Contributor accounts can upload, edit and manage papers.
                            </li>
                            <li>
                                All features on the platform are free to use.
                            </li>
                        </ul>
                    </div>
                    <button className="accountTypeButton" disabled={loading} onClick={handleSubmit}>
                        {(OTPSent) ? "Change Role" : "Verify Email"}
                        <FiArrowRight />
                    </button>
                </div>
            </section >
        </>
    );
};
