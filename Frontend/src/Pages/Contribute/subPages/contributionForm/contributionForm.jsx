import "./contributionForm.css";
import { useEffect, useState } from "react";
import { FiUpload } from "react-icons/fi";
import { getPaperToEdit, savePaperChanges, uploadPaper } from "../../../../ApiCalls/api_call";
import { useSearchParams } from "react-router-dom";
import { disciplines } from "../../../../Store/disciplines";

export const ContributionForm = () => {

    // ============================
    // variables
    // ============================
    const [paper, setPaper] = useState({
        subject: "",
        code: "",
        teacher: "",
        discipline: "",
        semester: "",
        year: "",
        type: ""
    });
    const [agreement, setAgreement] = useState(false);
    const [paperImage, setPaperImage] = useState(null);
    let [searchParams, setSearchParams] = useSearchParams();
    let PaperId = searchParams.get("id");
    let [entitiesChanged, setEntitiesChanged] = useState([]);
    const [message, setMessage] = useState({
        message: null,
        type: null
    });

    // =================================================
    // Fetching paper to edit
    // =================================================
    useEffect(() => {
        if (PaperId) {
            getPaperToEdit(PaperId, setPaper, setAgreement);
        }
    }, [PaperId]);

    // =================================================
    // Handling changes in edit + normal form
    // =================================================
    const handleChange = (e) => {
        if (PaperId) {
            setEntitiesChanged((prev) =>
                prev.includes(e.target.name) ? prev : [...prev, e.target.name]
            );
        }

        setPaper(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    // =================================================
    // Handling file upload in edit + normal form
    // =================================================
    const handleFile = (e) => {
        if (e.target.files.length > 0) {
            setPaperImage(e.target.files[0]);
        }

        if (PaperId) {
            setEntitiesChanged((prev) =>
                prev.includes("paperImage") ? prev : [...prev, "paperImage"]
            );
            setPaper(prev => ({
                ...prev,
                "paperImage": null
            }));
        }
    };

    // =================================================
    // Handling form submission in edit + normal form
    // =================================================
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!agreement) {
            setMessage({
                message: "please check the checkbox",
                type: "error"
            })
            return;
        }
        if (!paperImage && !paper.paperImage) {
            setMessage({
                message: "please upload the paper.",
                type: "error"
            })
            return;
        }
        const paperData = new FormData();
        paperData.append("subject", paper.subject)
        paperData.append("code", paper.code)
        paperData.append("teacher", paper.teacher);
        paperData.append("discipline", paper.discipline)
        paperData.append("semester", paper.semester)
        paperData.append("year", paper.year)
        paperData.append("type", paper.type)
        paperData.append("paperImage", paperImage);
        paperData.append("agreement", agreement);

        if (!PaperId) {
            uploadPaper(paperData, setMessage, setPaper, setPaperImage, setAgreement)
        }
        else {
            let editData = new FormData()
            entitiesChanged.map((entity) => {
                if (entity === "paperImage") {
                    editData.append("updatedImage", paperImage);
                } else {
                    editData.append(entity, paper[entity]);
                }
            });
            editData.append("id", PaperId);
            editData.append("entitiesChanged", JSON.stringify(entitiesChanged))
            savePaperChanges(setMessage, editData);
        }
    };

    return (
        <>
            <section className="contributionCard">
                <div className="contributionHeading">
                    <span className="headingBadge">
                        Upload Contribution
                    </span>
                    <h1>
                        Upload a New
                        <span> Past Paper</span>
                    </h1>
                    <p>
                        Help thousands of students by sharing previous
                        examination papers from your university.
                    </p>
                </div>
                <form
                    onSubmit={handleSubmit}
                    className="contributionForm"
                >
                    <div className="formGroup">
                        <label>
                            Institute Name
                        </label>
                        <input
                            style={{ cursor: "not-allowed" }}
                            type="text"
                            value="KUST"
                            readOnly
                        />
                    </div>
                    <div className="formGroup">
                        <label>
                            Subject Name
                        </label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Programming Fundamentals"
                            value={paper.subject}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="formGroup">
                        <label>
                            Course Code
                        </label>
                        <input
                            type="text"
                            name="code"
                            placeholder="CS-101"
                            value={paper.code}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="formGroup">
                        <label>
                            Teacher Name
                        </label>
                        <input
                            type="text"
                            name="teacher"
                            placeholder="Sir John"
                            value={paper.teacher}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="formGroup">
                        <label>
                            Discipline
                        </label>
                        <select
                            name="discipline"
                            value={paper.discipline}
                            onChange={handleChange}
                        >
                            <option value="">
                                Select Discipline
                            </option>
                            {
                                disciplines.map((dis, i) => {
                                    return <option value={dis} key={i}>{dis}</option>
                                })
                            }
                        </select>
                    </div>
                    <div className="formGroup">
                        <label>
                            Semester
                        </label>
                        <select
                            name="semester"
                            value={paper.semester}
                            onChange={handleChange}
                        >
                            <option value="">
                                Select Semester
                            </option>
                            <option>1st Semester</option>
                            <option>2nd Semester</option>
                            <option>3rd Semester</option>
                            <option>4th Semester</option>
                            <option>5th Semester</option>
                            <option>6th Semester</option>
                            <option>7th Semester</option>
                            <option>8th Semester</option>
                            <option>9th Semester</option>
                            <option>10th Semester</option>
                        </select>
                    </div>
                    <div className="formGroup">
                        <label>
                            Academic Year
                        </label>
                        <select
                            name="year"
                            value={paper.year}
                            onChange={handleChange}
                        >
                            <option value="">
                                Select Year
                            </option>
                            <option>2026</option>
                            <option>2025</option>
                            <option>2024</option>
                            <option>2023</option>
                            <option>2022</option>
                        </select>
                    </div>
                    <div className="formGroup">
                        <label>
                            Paper Type
                        </label>
                        <select
                            name="type"
                            value={paper.type}
                            onChange={handleChange}
                        >
                            <option value="">
                                Select Type
                            </option>
                            <option>
                                Mid Term
                            </option>
                            <option>
                                Final Term
                            </option>
                        </select>
                    </div>
                    <div className="formGroup fullWidth">

                        <label>
                            Upload Past Paper Images
                        </label>

                        <label
                            htmlFor="paperImageUpload"
                            className="uploadBox"
                        >

                            {(paperImage || paper.paperImage)
                                ?
                                <img style={{ width: "100%" }} src={(paper.paperImage) ? paper.paperImage : URL.createObjectURL(paperImage)}></img>
                                :
                                <>
                                    <FiUpload className="uploadIcon" />

                                    <h3>
                                        Drag & Drop Images Here
                                    </h3>

                                    <p>
                                        or click to browse your computer
                                    </p>

                                    <span>
                                        JPG, JPEG, PNG • Maximum 10 MB
                                    </span>
                                </>
                            }
                        </label>

                        <input
                            id="paperImageUpload"
                            type="file"
                            accept="image/png,image/jpeg,image/jpg"
                            hidden
                            onChange={(e) => handleFile(e)}
                        />

                    </div>
                    <div className="agreementBox fullWidth">
                        <label className="agreementLabel">
                            <input
                                type="checkbox"
                                name="agreement"
                                checked={(agreement) ? true : false}
                                onChange={(e) => { setAgreement(!agreement) }}
                                required
                            />
                            <span>
                                By uploading a paper, you confirm that you have
                                permission to share it and that it doesn't contain
                                confidential student information.
                            </span>
                        </label>
                    </div>
                    {
                        (message.message)
                            ?
                            <p className={`messagePara fullWidth ${message.type === "error" ? "error" : "success"}`}>
                                {message.message}
                            </p>
                            :
                            <></>
                    }
                    <button
                        type="submit"
                        className="submitContributionBtn"
                    >
                        <FiUpload />
                        Upload Contribution
                    </button>
                </form>
            </section>
        </>
    );

};