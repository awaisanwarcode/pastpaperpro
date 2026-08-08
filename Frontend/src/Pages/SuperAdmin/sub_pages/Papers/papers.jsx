import {
    FaEye,
    FaEdit,
    FaTrash,
    FaCheckCircle,
    FaTimesCircle
} from "react-icons/fa";
import "./papers.css";
import { disciplines } from "../../../../Store/disciplines";
import { useEffect, useState } from "react";
import { delThePaper, getAllPapers, getFilteredPapersForSADashboard, publishThePaper, rejectThePaper } from "../../../../ApiCalls/api_call";

export const Papers = () => {
    let [papers, setPapers] = useState(null);
    let [loading, setLoading] = useState(false);
    useEffect(() => {
        getAllPapers(setPapers, setLoading);
    }, []);

    let [filters, setFilters] = useState({
        discipline: "",
        semester: "",
        type: "",
        status: ""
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
                <select value={filters.status} onChange={(e) => setFilters((prev) => ({ ...prev, ["status"]: e.target.value }))}>
                    <option value="">
                        Status
                    </option>
                    <option value="published">Published</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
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
                            <th>Year</th>
                            <th>Status</th>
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
                                            <td>{v.year}</td>
                                            <td>
                                                <span className={`paperStatus ${v.status}`}>
                                                    {v.status}
                                                </span>
                                            </td>
                                            <td>
                                                {v.contributor}
                                            </td>
                                            <td>
                                                <div className="SA_PaperActions">
                                                    <button title="Preview" disabled={loading} onClick={() => window.open(v.paperImage)}>
                                                        <FaEye />
                                                    </button>
                                                    <button
                                                        className="publishBtn"
                                                        title="Publish"
                                                        disabled={loading}
                                                        onClick={() => publishThePaper(v._id, setPapers, setLoading)}
                                                    >
                                                        <FaCheckCircle />
                                                    </button>
                                                    <button
                                                        className="rejectBtn"
                                                        title="Reject"
                                                        disabled={loading}
                                                        onClick={() => rejectThePaper(v._id, setPapers, setLoading)}
                                                    >
                                                        <FaTimesCircle />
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