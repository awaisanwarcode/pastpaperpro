import {
    FaEye,
    FaTrash
} from "react-icons/fa";
import "./papers.css";
import { disciplines } from "../../../../Store/disciplines";
import { useEffect, useState } from "react";
import { delThePaper, downloadThePaper, getAllPapers, getFilteredPapersForSADashboard } from "../../../../ApiCalls/api_call";

export const Papers = () => {
    let [papers, setPapers] = useState(null);
    let [loading, setLoading] = useState(false);
    useEffect(() => {
        getAllPapers(setPapers, setLoading);
    }, []);

    let [filters, setFilters] = useState({
        discipline: "",
        semester: "",
        type: ""
    });

    const applyFilters = () => {
        getFilteredPapersForSADashboard(filters, setFilters, setPapers, setLoading);
    }

    return (
        <section className="SA_PapersPg">
            <div className="SA_PaperFilters">
                <select value={filters.discipline} onChange={(e) => setFilters((prev) => ({ ...prev, ["discipline"]: e.target.value }))}>
                    <option value="">
                        Disciplines
                    </option>
                    {
                        disciplines.map((v, i) => {
                            return (
                                <option value={v} key={i}>
                                    {v}
                                </option>
                            )
                        })
                    }
                </select>
                <select value={filters.semester} onChange={(e) => setFilters((prev) => ({ ...prev, ["semester"]: e.target.value }))}>
                    <option value="">
                        Semester
                    </option>
                    <option value="1st Semester">1st</option>
                    <option value="2nd Semester">2nd</option>
                    <option value="3rd Semester">3rd</option>
                    <option value="4th Semester">4th</option>
                    <option value="5th Semester">5th</option>
                    <option value="6th Semester">6th</option>
                    <option value="7th Semester">7th</option>
                    <option value="8th Semester">8th</option>
                    <option value="9th Semester">9th</option>
                    <option value="10th Semester">10th</option>
                </select>
                <select value={filters.type} onChange={(e) => setFilters((prev) => ({ ...prev, ["type"]: e.target.value }))}>
                    <option value="">
                        Paper Type
                    </option>
                    <option value="Mid Term">Mid</option>
                    <option value="Final Term">Final</option>
                </select>
                <button className="filterApplyBtn" onClick={applyFilters}>
                    Apply
                </button>
            </div>
            <div className="SA_PaperTableContainer">
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Type</th>
                            <th>File</th>
                            <th>Year</th>
                            <th>Contributor</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            (papers) ?
                                papers.map((v, i) => {
                                    return (
                                        <tr key={i}>
                                            <td>{v.subject}</td>
                                            <td>{v.type}</td>
                                            <td>
                                                <span className={`fileBadge ${v.paperFileType === "pdf" ? "pdf" : "image"}`}>
                                                    {v.paperFileType === "pdf" ? "PDF" : "Image"}
                                                </span>
                                            </td>
                                            <td>{v.year}</td>
                                            <td>
                                                {v.contributor}
                                            </td>
                                            <td>
                                                <div className="SA_PaperActions">
                                                    <button title="Preview" disabled={loading} onClick={() => v.paperFileType === "pdf" ? downloadThePaper(v._id) : window.open(v.paperImages?.[0] || v.paperImage)}>
                                                        <FaEye />
                                                    </button>
                                                    <button
                                                        className="deleteBtn"
                                                        title="Delete"
                                                        disabled={loading}
                                                        onClick={() => delThePaper(v._id, setPapers, setLoading)}
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                                :
                                <tr>
                                    <td>{(loading) ? "Loading ..." : "Papers not exist."}</td>
                                </tr>
                        }
                    </tbody>
                </table>
            </div>
        </section>
    );
};