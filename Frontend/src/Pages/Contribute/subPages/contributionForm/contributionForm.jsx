import "./contributionForm.css";
import { useEffect, useState } from "react";
import { FiFileText, FiUpload } from "react-icons/fi";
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
        type: "",
        paperImages: [],
        paperFileType: "image"
    });
    const [agreement, setAgreement] = useState(false);
    const [paperFiles, setPaperFiles] = useState([]);
    const [submitting, setSubmitting] = useState(false);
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
    const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
    const MAX_PDF_SIZE = 20 * 1024 * 1024;

    const handleFile = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        const isPdf = (file) => file.type === "application/pdf";
        const isImage = (file) => ["image/png", "image/jpeg", "image/jpg"].includes(file.type);
        const pdfs = files.filter(isPdf);
        const images = files.filter(isImage);

        if (images.length + pdfs.length !== files.length) {
            setMessage({ message: "Only JPG, JPEG, PNG or PDF files are allowed.", type: "error" });
            return;
        }

        if (pdfs.length > 0 && files.length !== 1) {
            setMessage({ message: "Upload either a single PDF or up to 2 images.", type: "error" });
            return;
        }

        if (images.length > 2) {
            setMessage({ message: "You can upload up to 2 images.", type: "error" });
            return;
        }

        if (images.some((file) => file.size > MAX_IMAGE_SIZE)) {
            setMessage({ message: "Each image must be 10 MB or less.", type: "error" });
            return;
        }

        if (pdfs.some((file) => file.size > MAX_PDF_SIZE)) {
            setMessage({ message: "PDF must be 20 MB or less.", type: "error" });
            return;
        }

        setMessage({ message: null, type: null });
        setPaperFiles(files);

        if (PaperId) {
            setEntitiesChanged((prev) =>
                prev.includes("paperImage") ? prev : [...prev, "paperImage"]
            );
            setPaper(prev => ({
                ...prev,
                paperImages: [],
                paperImage: null
            }));
        }
    };

    // =================================================
    // Handling form submission in edit + normal form
    // =================================================
    const handleSubmit = (e) => {
        e.preventDefault();
        if (submitting) return;
        if (!agreement) {
            setMessage({
                message: "please check the checkbox",
                type: "error"
            })
            return;
        }
        const hasExistingFiles = paper.paperImages?.length > 0 || paper.paperImage;
        if (!paperFiles.length && !hasExistingFiles) {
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
        paperFiles.forEach((file) => paperData.append("paperFiles", file));
        paperData.append("agreement", agreement);

        setSubmitting(true);
        if (!PaperId) {
            uploadPaper(paperData, setMessage, setPaper, setPaperFiles, setAgreement)
                .finally(() => setSubmitting(false));
        }
        else {
            let editData = new FormData()
            entitiesChanged.map((entity) => {
                if (entity === "paperImage") {
                    paperFiles.forEach((file) => editData.append("updatedFiles", file));
                } else {
                    editData.append(entity, paper[entity]);
                }
            });
            editData.append("id", PaperId);
            editData.append("entitiesChanged", JSON.stringify(entitiesChanged))
            savePaperChanges(setMessage, editData)
                .finally(() => setSubmitting(false));
        }
    };

    const displayFiles = paperFiles.length
        ? paperFiles.map((file) => ({
            url: URL.createObjectURL(file),
            type: file.type,
            name: file.name
        }))
        : (paper.paperImages?.length
            ? paper.paperImages.map((url) => ({
                url,
                type: paper.paperFileType,
                name: "Uploaded paper"
            }))
            : (paper.paperImage
                ? [{ url: paper.paperImage, type: paper.paperFileType || "image", name: "Uploaded paper" }]
                : []));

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
                            Upload Past Paper
                        </label>

                        <label
                            htmlFor="paperImageUpload"
                            className="uploadBox"
                        >

                            {displayFiles.length > 0
                                ?
                                <div className="paperFilePreviews">
                                    {
                                        displayFiles.map((file, index) => {
                                            const isPdf = file.type === "application/pdf" || file.type === "pdf";
                                            return (
                                                <div className="paperFilePreview" key={index}>
                                                    {
                                                        isPdf
                                                            ?
                                                            <>
                                                                <FiFileText className="pdfPreviewIcon" />
                                                                <p>{file.name}</p>
                                                            </>
                                                            :
                                                            <img src={file.url} alt={`Paper ${index + 1}`} />
                                                    }
                                                    <span className={`fileTypeTag ${isPdf ? "pdf" : "image"}`}>
                                                        {isPdf ? "PDF" : "Image"}
                                                    </span>
                                                </div>
                                            );
                                        })
                                    }
                                </div>
                                :
                                <>
                                    <FiUpload className="uploadIcon" />

                                    <h3>
                                        Drag & Drop Paper Files Here
                                    </h3>

                                    <p>
                                        or click to browse your computer
                                    </p>

                                    <span>
                                        1 image (one-sided), 2 images (two-sided), or 1 PDF
                                    </span>
                                    <span>
                                        JPG, JPEG, PNG up to 10 MB each • PDF up to 20 MB
                                    </span>
                                </>
                            }
                        </label>

                        <input
                            id="paperImageUpload"
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,application/pdf"
                            multiple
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
                        disabled={submitting}
                    >
                        <FiUpload />
                        {submitting ? (PaperId ? "Saving..." : "Uploading...") : "Upload Contribution"}
                    </button>
                </form>
            </section>
        </>
    );

};