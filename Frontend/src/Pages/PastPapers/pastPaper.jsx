import "./pastPapers.css";
import { Navbar } from "../../Components/Navbar/navbar";

import {
    FiFilter,
    FiRefreshCw,
    FiChevronLeft,
    FiChevronRight,
    FiArrowDownCircle,
    FiArrowRight
} from "react-icons/fi";
import { useEffect, useState } from "react";
import { getPastpapers, getFilteredPapers, downloadThePaper } from "../../ApiCalls/api_call";
import { useNavigate } from "react-router-dom";
import { disciplines } from "../../Store/disciplines";

export const PastPapers = () => {
    const PAGE_SIZE = 6;
    let [pastPapers, setPastpapers] = useState(null);
    let [currPastPapers, setCurrPastpapers] = useState(null);
    let [startIdx, setStartIdx] = useState(0);
    let [loading, setLoading] = useState(true);
    let total_pgs = pastPapers ? Math.ceil(pastPapers.length / PAGE_SIZE) : 0;

    useEffect(() => {
        getPastpapers(setPastpapers, setLoading);
    }, []);
    const navigate = useNavigate();

    // ==============================
    // FILTRATION HANDLING
    // ==============================
    let [filters, setFilters] = useState({
        discipline: "",
        semester: "",
        year: "",
        type: ""
    });
    const handleChange = (e) => {
        setFilters((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }

    // ==============================
    // TO GET CURRENT PAGE DATA
    // ==============================
    useEffect(() => {
        if (!pastPapers) return;
        const slicedPapers = pastPapers.slice(startIdx, startIdx + PAGE_SIZE);
        setCurrPastpapers(slicedPapers.length ? slicedPapers : null);
    }, [pastPapers, startIdx]);

    // ==============================
    // TO GET THE FILTERED DATA
    // ==============================
    useEffect(() => {
        if (filters.discipline || filters.semester || filters.type || filters.year) {
            getFilteredPapers(setPastpapers, filters, setLoading);
            setStartIdx(0);
        }
    }, [filters]);

    if (loading) {
        return (
            <>
                <Navbar />
                <section className="previewStatusPage">
                    <div className="statusCard">
                        <div className="loadingSpinner"></div>
                        <h2>Loading Papers...</h2>
                        <p>Please wait while we prepare papers.</p>
                    </div>
                </section>
            </>
        );
    } else {
        return (
            <>
                <header>
                    <Navbar />
                </header>
                <main className="pastPapersPage">
                    <section className="pastpapers-hero">
                        <p className="heroBadge">
                            University Examination Archive
                        </p>
                        <h1>
                            Find Every <span>Past Paper</span> You Need
                        </h1>
                        <p className="heroDescription">
                            Filter, preview and download previous examination
                            papers shared by students from different disciplines,
                            semesters and academic sessions.
                        </p>
                    </section>
                    <section className="papersContainer">
                        {/* ========= FILTERS ========= */}
                        <aside className="filterSidebar">
                            <div className="filterHeading">
                                <h3>
                                    <FiFilter />
                                    Filters
                                </h3>
                                <button onClick={() => {
                                    getFilteredPapers(
                                        setPastpapers,
                                        {
                                            discipline: "",
                                            semester: "",
                                            year: "",
                                            type: ""
                                        },
                                        setLoading
                                    );
                                    setFilters({
                                        discipline: "",
                                        semester: "",
                                        year: "",
                                        type: ""
                                    });
                                    setStartIdx(0);
                                }}>
                                    <FiRefreshCw />
                                </button>
                            </div>
                            <div className="filterGroup">
                                <label>Discipline</label>
                                <select name="discipline" value={filters.discipline} onChange={handleChange}>
                                    <option value="">All Discipline</option>
                                    {
                                        disciplines.map((dis, i) => {
                                            return <option value={dis} key={i}>{dis}</option>
                                        })
                                    }
                                </select>
                            </div>
                            <div className="filterGroup">
                                <label>Semester</label>
                                <select name="semester" value={filters.semester} onChange={handleChange}>
                                    <option value="">All Semesters</option>
                                    <option value="1st Semester">Semester 1</option>
                                    <option value="2nd Semester">Semester 2</option>
                                    <option value="3rd Semester">Semester 3</option>
                                    <option value="4th Semester">Semester 4</option>
                                    <option value="5th Semester">Semester 5</option>
                                    <option value="6th Semester">Semester 6</option>
                                    <option value="7th Semester">Semester 7</option>
                                    <option value="8th Semester">Semester 8</option>
                                    <option value="9th Semester">Semester 9</option>
                                    <option value="10th Semester">Semester 10</option>
                                </select>
                            </div>
                            <div className="filterGroup">
                                <label>Academic Session</label>
                                <select name="year" value={filters.year} onChange={handleChange}>
                                    <option value="">All Years</option>
                                    <option value="2026">2026</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                </select>
                            </div>
                            <div className="filterGroup">
                                <label>Paper Type</label>
                                <select name="type" value={filters.type} onChange={handleChange}>
                                    <option value="">All Papers</option>
                                    <option value="Mid Term">Mid Term</option>
                                    <option value="Final Term">Final Term</option>
                                </select>
                            </div>
                        </aside>
                        {/* ========= PAST PAPERS ========= */}
                        <div className="papersContent">
                            <div className="papers-grid">
                                {
                                    currPastPapers
                                        ?
                                        currPastPapers.map((paper, i) => (
                                            <div className="paper-card" key={paper._id || i}>
                                                <div className="card-header">
                                                    <span className="paper-code">
                                                        {paper.code}
                                                    </span>
                                                    <div className="card-header-tags">
                                                        <span className={`paper-file-badge ${paper.paperFileType === "pdf" ? "pdf" : "image"}`}>
                                                            {paper.paperFileType === "pdf" ? "PDF" : "Image"}
                                                        </span>
                                                        <span className={`paper-type ${paper.type.toLowerCase().replace(" ", "-")}`}>
                                                            {paper.type}
                                                        </span>
                                                    </div>
                                                </div>
                                                <h3 className="paper-subject">
                                                    {paper.subject}
                                                </h3>
                                                <div className="paper-contributor">
                                                    Uploaded By: {paper.contributor || "Contributor Name"}
                                                </div>
                                                <div className="card-meta">
                                                    <div className="meta-item">
                                                        <span className="meta-label">
                                                            YEAR:
                                                        </span>
                                                        <span className="meta-value">
                                                            {paper.year}
                                                        </span>
                                                    </div>
                                                    <div className="meta-item">
                                                        <span className="meta-label">
                                                            TERM:
                                                        </span>
                                                        <span className="meta-value">
                                                            {paper.semester}
                                                        </span>
                                                    </div>
                                                    <div className="meta-item">
                                                        <span className="meta-label">
                                                            DISCIPLINE:
                                                        </span>
                                                        <span className="meta-value">
                                                            {paper.discipline}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="card-footer">
                                                    <button
                                                        className="download-btn"
                                                        onClick={() => { downloadThePaper(paper._id) }}
                                                    >
                                                        <FiArrowDownCircle />
                                                        Download Paper
                                                    </button>
                                                    <button
                                                        className="view-btn"
                                                        onClick={() => navigate(`/paper/preview/${paper._id}`)}
                                                    >
                                                        View Paper
                                                        <FiArrowRight />
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                        :
                                        <div className="emptyPapers">
                                            <h2>
                                                No Past Papers Available
                                            </h2>

                                            <p>
                                                There are currently no past papers available to display.
                                                Please check back later or contribute a past paper to help other students.
                                            </p>
                                        </div>
                                }
                            </div>
                            {/* ===== Pagination ===== */}
                            <section className="pagination">
                                <button disabled={(startIdx <= 0) ? true : false} onClick={() => setStartIdx(startIdx - PAGE_SIZE)}>
                                    <FiChevronLeft />
                                </button>
                                <button disabled={(!pastPapers || pastPapers[startIdx + PAGE_SIZE + 1] === undefined) ? true : false} onClick={() => setStartIdx(startIdx + PAGE_SIZE)}>
                                    <FiChevronRight />
                                </button>
                            </section>
                        </div>
                    </section>
                </main>
            </>
        );
    }
};