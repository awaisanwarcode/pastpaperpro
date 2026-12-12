import axios from "axios";
export const API_URL = import.meta.env.VITE_API_URL;

let authRequestSeq = 0;

// =======================
// Registration
// =======================
export const userRegisteration = (credentails, setOtp, setMessage) => {
    setMessage({ message: "Sending verification code...", type: "success" });
    return axios.post(`${API_URL}/user/register`, credentails, {
        headers: {
            'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
    })
        .then((res) => {
            if (res.data.success) {
                setOtp(true);
                setMessage({ message: res.data.message, type: "success" });
            } else {
                setMessage({ message: res.data.message, type: "error" });
            }
        }).catch(err => {
            setMessage({ message: "Registration failed.", type: "error" });
        })
}

// =======================
// Verify User Email
// =======================
export const verifyUserEmail = (credentails, navigate, setMessage, setIsLoggedIn, setRole) => {
    authRequestSeq++;
    setMessage({ message: "Loading, please wait...", type: "success" })
    return axios.post(`${API_URL}/user/email/verify`, credentails, {
        headers: {
            'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
    })
        .then((res) => {
            if (res.data.success) {
                setIsLoggedIn(true);
                setRole(res.data.role);
                navigate("/");
            } else {
                setMessage({ message: res.data.message, type: "error" });
            }
        }).catch(err => {
            setMessage({ message: "Email verification failed.", type: "error" });
        })
}

// =======================
// Login
// =======================
export const loginCall = (credentails, setMessage, navigate, setIsLoggedIn, setRole) => {
    authRequestSeq++;
    return axios.post(`${API_URL}/user/login`, credentails, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setIsLoggedIn(true);
            setRole(res.data.role);
            if (res.data.url) {
                navigate(res.data.url);
            } else {
                navigate("/");
            }
        } else {
            setMessage({ message: res.data.message, type: "error" });
        }
    }).catch((err) => {
        setMessage({ message: "Something went wrong.", type: "error" });
    })
}

// =======================
// Logout
// =======================
export const logoutCall = (setIsLoggedIn, setRole) => {
    authRequestSeq++;
    axios.get(`${API_URL}/user/logout`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setIsLoggedIn(false);
            setRole(null);
            window.location.replace("/");
        }
    }).catch((err) => {
        console.log("line.No 62 in LogoutCall in api_call.jsx: Logout failed.");
    })
}

// =====================
// Is User Logged In?
// =====================
export const isUserLoggedIn = (setIsLoggedIn, setRole) => {
    const requestId = ++authRequestSeq;
    axios.get(`${API_URL}/user/isLoggedIn`, {
        withCredentials: true
    }).then((res) => {
        if (requestId !== authRequestSeq) return;
        if (res.data.success) {
            setIsLoggedIn(true);
            setRole(res.data.role);
        } else {
            setIsLoggedIn(false);
            setRole(null);
        }
    }).catch((err) => {
        console.log(err);
    })
}

// =======================
// Upload Paper
// =======================
export const uploadPaper = (paperData, setMessage, setPaper, setPaperFiles, setAgreement) => {
    setMessage({ message: "Processing...", type: "success" });
    return axios.post(`${API_URL}/user/upload/paper`, paperData, {
        withCredentials: true,
        headers: {
            "Content-Type": 'multipart/form-data'
        }
    }).then((res) => {
        if (res.data.success) {
            setMessage({ message: res.data.message, type: "success" });
            setPaper({
                subject: "",
                code: "",
                teacher: "",
                discipline: "",
                semester: "",
                year: "",
                type: "",
                description: ""
            });
            setPaperFiles([]);
            setAgreement(false);
        } else {
            setMessage({ message: res.data.message, type: "error" });
        }
    }).catch((err) => {
        setMessage({ message: "Something went wrong.", type: "error" });
        console.log(err);
    })
}

// ===========================================================
// Verify that Contributor access to contribute page not user
// ===========================================================
export const verifyContributorAccess = (setMessage, setSubPage, setContName) => {
    axios.get(`${API_URL}/contributor/verify`, {
        withCredentials: true
    }).then((res) => {
        if (!res.data.success) {
            setMessage({
                message: res.data.message,
                type: "error"
            });
        } else {
            setContName(res.data.contributor_name);
            setSubPage("Home");
        }
    }).catch((err) => {
        setMessage({
            message: "Something went wrong.",
            type: "error"
        });
    })
}

// ===========================================================
// Get All Pastpapers
// ===========================================================
export const getPastpapers = (setPastpapers, setLoading) => {
    axios.get(`${API_URL}/get/pastpapers`)
        .then((res) => {
            if (res.data.success) {
                setPastpapers(res.data.data);
            }
        })
        .catch((err) => console.log(err))
        .finally(() => {
            setLoading(false);
        })
}

// ===========================================================
// Get Single Pastpaper
// ===========================================================
export const getPaper = (id, setPaperImgs, setFileType, setLoading, navigate) => {
    setLoading(true);
    axios.post(`${API_URL}/get/paper`, { id }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setLoading(false);
            setFileType(res.data.fileType || "image");
            setPaperImgs(res.data.imgs?.length ? res.data.imgs : (res.data.img ? [res.data.img] : []));
        }

        if (!res.data.success && res.data.message === "Please login first.") {
            navigate("/auth/login");
        }

        if (!res.data.success) {
            alert(res.data.message);
            setLoading(false);
            setPaperImgs([]);
            setFileType("image");
            navigate("/pastpapers");
        }
    }).catch((err) => {
        alert("Something went wrong.");
    })
}

// ===========================================================
// Verify Email For Pass Recvry
// ===========================================================
export const verifyEmailForPassRecvry = (setOtpsent, setMessage, email) => {
    setMessage({
        message: "Sending OTP, Please wait...",
        type: "success"
    });
    return axios.post(`${API_URL}/forget/password`, { email })
        .then((res) => {
            if (res.data.success) {
                setMessage({
                    message: "Enter the OTP, sent to your email.",
                    type: "success"
                });
                setOtpsent(true);
            } else {
                setMessage({
                    message: res.data.message,
                    type: "error"
                });
            }
        }).catch((err) => {
            setMessage({
                message: "Something went wrong.",
                type: "error"
            });
        })
}

// ===========================================================
// Reset Password
// ===========================================================
export const resetPassword = (setMessage, data) => {
    setMessage({
        message: "Reseting your password...",
        type: "success"
    });
    return axios.post(`${API_URL}/reset/password`, data)
        .then((res) => {
            if (res.data.success) {
                window.location.replace("/");
            } else {
                setMessage({
                    message: res.data.message,
                    type: "error"
                });
            }
        }).catch((err) => {
            setMessage({
                message: "Something went wrong.",
                type: "error"
            });
        })
}

// ===========================================================
// Get User Contributions
// ===========================================================
export const getContributions = (setPapers) => {
    axios.get(`${API_URL}/get/contributions`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setPapers(res.data.Papers)
        }
    }).catch((err) => {
        console.log(err);
    })
}

// ===========================================================
// Delete Contribution
// ===========================================================
export const delPaper = (paper_id, contributor_id, setPapers, setLoading) => {
    setLoading(true);
    axios.post(`${API_URL}/del/contributions`, { paper_id, contributor_id }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setPapers((prev) => prev.filter((e) => e._id !== paper_id));
        }
        setLoading(false);
    }).catch((err) => {
        console.log(err);
        setLoading(false);
    })
}

// ===========================================================
// Get Paper Details to Edit
// ===========================================================
export const getPaperToEdit = (id, setPaper, setAgreement) => {
    axios.post(`${API_URL}/get/paperDetails/toEdit`, { id }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setAgreement(res.data.paperData.agreement);
            setPaper({
                subject: res.data.paperData.subject,
                code: res.data.paperData.code,
                teacher: res.data.paperData.teacher,
                discipline: res.data.paperData.discipline,
                semester: res.data.paperData.semester,
                year: res.data.paperData.year,
                type: res.data.paperData.type,
                description: res.data.paperData.description,
                paperImage: res.data.paperData.paperImage,
                paperImages: res.data.paperData.paperImages?.length
                    ? res.data.paperData.paperImages
                    : (res.data.paperData.paperImage ? [res.data.paperData.paperImage] : []),
                paperFileType: res.data.paperData.paperFileType || "image"
            });
        }
    }).catch((err) => {
        console.log(err);
    })
}

// ===========================================================
// Save Paper Changes
// ===========================================================
export const savePaperChanges = (setMessage, paperData) => {
    setMessage({
        message: "Saving your changes...",
        type: "success"
    });

    return axios.post(`${API_URL}/save/changes`, paperData, {
        withCredentials: true,
        headers: {
            "Content-Type": "multipart/form-data"
        }
    }).then((res) => {
        if (res.data.success) {
            setMessage({
                message: "Saved Successfully",
                type: "success"
            })
        } else {
            setMessage({
                message: res.data.message,
                type: "error"
            })
        }
    }).catch((err) => {
        console.log(err)
        setMessage({
            message: "Something went wrong.",
            type: "error"
        })
    })
}

// ===========================================================
// Get Filtered Papers
// ===========================================================
export const getFilteredPapers = (setPastpapers, filters, setLoading) => {
    setLoading(true);
    axios.post(`${API_URL}/filtered/paper`, { filters })
        .then((res) => {
            if (res.data.success) {
                setPastpapers(res.data.papers);
            }
        }).catch((err) => {
            console.log("Err = ", err);
        }).finally(() => {
            setLoading(false);
        });
}

// ===========================================================
// Download The Paper
// ===========================================================
export const downloadThePaper = (paperId) => {
    axios.post(`${API_URL}/download/paper`, { paperId }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            const urls = res.data.urls?.length ? res.data.urls : (res.data.url ? [res.data.url] : []);
            urls.forEach((url) => window.open(url, "_blank"));
        } else {
            alert(res.data.message);
        }
    }).catch((err) => {
        console.log("Error = ", err);
    })
}

// ===========================================================
// Verification of User to Grant Access to AI Chatbot
// ===========================================================
export const verifyUserAccessToAI = (setChatOpen) => {
    axios.get(`${API_URL}/ai/grantAccess`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setChatOpen(true);
        } else {
            alert(res.data.message);
        }
    }).catch((err) => {
        console.log("Error = ", err);
    })
}

// ==========================
// Chat bot conversation
// ==========================
export const getAIResponse = (setChatLoading, setConversation, message, id) => {
    setChatLoading(true);
    axios.post(`${API_URL}/ai/getConversation`, { message, id }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setChatLoading(false);
            setConversation((prev) => ([
                ...prev, {
                    text: res.data.AiRes,
                    by: "AI"
                }
            ]));
        }
        else {
            setChatLoading(false);
            alert(res.data.message)
        }
    }).catch((err) => {
        console.log("Error = ", err)
        setChatLoading(false)
    })
}

// ===============================
// Verify Email To Change Account
// ===============================
export const verifyEmailToChangeAccount = (setLoading, setMessage, setOTPSent, formData) => {
    setLoading(true);
    setMessage({
        text: "loading ...",
        type: "success"
    });
    axios.post(`${API_URL}/verify/email/account-change`, { formData }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setOTPSent(true);
            setMessage({
                text: "OTP sent to your email.",
                type: "success"
            });
        } else {
            setMessage({
                text: res.data.message,
                type: "error"
            });
        }
    }).catch((err) => {
        setMessage({
            text: "something went wrong.",
            type: "error"
        });
    }).finally(() => {
        setLoading(false);
    });
}

// ============================================
// Get Account Details for change Account page
// ============================================
export const getUserAccDetails = (setAccountData, setMessage) => {
    axios.get(`${API_URL}/user/account-details`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setAccountData(res.data.account_details);
        } else {
            setMessage({
                text: res.data.message,
                type: "error"
            })
        }
    }).catch((err) => {
        setMessage({
            text: "Something went wrong.",
            type: "error"
        });
    })
}

// ========================================
// Change (Upgrade/Downgrade) Account Type
// ========================================
export const ChangeAccountTypeApi = (setLoading, setMessage, formData, setRole) => {
    authRequestSeq++;
    setLoading(true);
    setMessage({
        text: "loading ...",
        type: "success"
    });
    axios.post(`${API_URL}/change-account`, formData, {
        withCredentials: true,
        headers: {
            'Content-Type': 'multipart/form-data'
        },
    }).then((res) => {
        if (res.data.success) {
            setLoading(false);
            setRole(res.data.role);
            setMessage({
                text: res.data.message,
                type: "success"
            });
        } else {
            setLoading(false);
            setMessage({
                text: res.data.message,
                type: "error"
            });
        }
    }).catch((err) => {
        setLoading(false);
        setMessage({
            text: "something went wrong.",
            type: "error"
        });
    });
}

// ==============================
// Verifyy the Super Admin
// ==============================
export const verifySupAdmin = (setMessage, setSubpage, navigate) => {
    axios.get(`${API_URL}/verify/superadmin`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setSubpage("Home");
        } else {
            setMessage({
                text: res.data.message,
                type: "error"
            });
        }
    }).catch((err) => {
        setMessage({
            text: "Somthing went wrong.",
            type: "error"
        });
    })
}

// ================================
// Get All Accounts.
// ================================
export const getAllAccounts = (setAccounts, setLoading) => {
    setLoading(true);
    axios.get(`${API_URL}/get/all/accounts`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setAccounts(res.data.accounts);
        }
    }).catch((err) => {
        console.log(err);
    }).finally(() => {
        setLoading(false);
    });
}

// ===============================
// Get filtered accounts.
// ===============================
export const getFilteredAccountsData = (filters, setFilters, setAccounts, setLoading) => {
    setLoading(true);
    axios.post(`${API_URL}/filtered/accounts`, { filters }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setAccounts(res.data.data);
        }
    }).catch((err) => {
        alert("Somthing went wrong.");
    }).finally(() => {
        setLoading(false);
    });
}

// =============================
// Account Status Change.
// =============================
export const changeUserStatus = (id, setAccount, newValue, setLoading) => {
    setLoading(true);
    axios.post(`${API_URL}/change/status`, { id, newValue }, {
        withCredentials: true
    }).then((res) => {
        if (!res.data.success) {
            alert(res.data.message);
        } else {
            setAccount((prev) =>
                prev.map((v) =>
                    v._id.toString() === id
                        ? { ...v, accountVerified: newValue }
                        : v
                )
            );
        }
    }).catch((err) => {
        alert("Something went wrong.")
    }).finally(() => {
        setLoading(false);
    });
}

// =============================
// Get All Papers.
// =============================
export const getAllPapers = (setPapers, setLoading) => {
    setLoading(true);
    axios.get(`${API_URL}/get/all/papers`, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setPapers(res.data.papers);
        }
    }).catch((err) => {
        console.log(err);
    }).finally(() => {
        setLoading(false);
    });
}

// ==============================
// Get filtered papers.
// ==============================
export const getFilteredPapersForSADashboard = (filters, setFilters, setPapers, setLoading) => {
    setLoading(true);
    axios.post(`${API_URL}/SADashboard/filtered/papers`, { filters }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setPapers(res.data.data);
        }
    }).catch((err) => {
        alert("Somthing went wrong.");
    }).finally(() => {
        setLoading(false);
    });
    setFilters({
        discipline: "",
        semester: "",
        type: ""
    });
}

// =============================
// Delete Paper
// =============================
export const delThePaper = (paperId, setPapers, setLoading) => {
    setLoading(true);
    axios.post(`${API_URL}/del/paper`, { paperId }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setPapers((prev) => {
                return prev.filter((v) => v._id !== paperId);
            })
        } else {
            alert(res.data.message);
        }
    }).catch((err) => {
        alert("Something went wrong.")
    }).finally(() => {
        setLoading(false);
    })
}

// =============================
// Submission of feedback.
// =============================
export const submitFeedBack = (feedBack, setFeedBack, setMessage, setLoading) => {
    setLoading(true);
    setMessage({
        text: "Loading...",
        type: "success"
    });
    axios.post(`${API_URL}/submit/feedback`, feedBack)
        .then((res) => {
            if (res.data.success) {
                setMessage({
                    text: res.data.message,
                    type: "success"
                });
                setFeedBack({
                    name: "",
                    email: "",
                    category: "",
                    subject: "",
                    message: ""
                });
            } else {
                setMessage({
                    text: res.data.message,
                    type: "error"
                });
            }
            setLoading(false);
        }).catch((err) => {
            setLoading(false);
            setMessage({
                text: "Something went wrong.",
                type: "error"
            });
        })
}

// =============================
// Delete Account
// =============================
export const delTheAccount = (id, setAccounts, setLoading) => {
    setLoading(true);
    let reason = prompt("Enter the reason of account deletion.");
    axios.post(`${API_URL}/del/account`, { userId: id, reason }, {
        withCredentials: true
    }).then((res) => {
        if (res.data.success) {
            setAccounts((prev) => {
                return prev.filter((v) => v._id !== id);
            })
        } else {
            alert(res.data.message);
        }
    }).catch((err) => {
        alert("Something went wrong.")
    }).finally(() => {
        setLoading(false);
    });
}