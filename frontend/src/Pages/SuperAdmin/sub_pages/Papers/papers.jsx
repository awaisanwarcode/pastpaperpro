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
    useEffect(() => {
        getAllPapers(setPapers);
    }, []);

    let [filters, setFilters] = useState({
        discipline: "",
        semester: "",
        type: "",
        status: ""
    });

    const applyFilters = () => {
        getFilteredPapersForSADashboard(filters, setPapers);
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
                    <option>1st</option>
                    <option>2nd</option>
                    <option>3rd</option>
                    <option>4th</option>
                    <option>5th</option>
                    <option>6th</option>
                    <option>7th</option>
                    <option>8th</option>
                </select>
                <select value={filters.type} onChange={(e) => setFilters((prev) => ({ ...prev, ["type"]: e.target.value }))}>
                    <option value="">
                        Paper Type
                    </option>
                    <option>Mid</option>
                    <option>Final</option>
                </select>
                <select value={filters.status} onChange={(e) => setFilters((prev) => ({ ...prev, ["status"]: e.target.value }))}>
                    <option value="">
                        Status
                    </option>
                    <option>Published</option>
                    <option>Pending</option>
                    <option>Rejected</option>
                </select>
                <button onClick={() => applyFilters()}>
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
                                                    <button title="Preview" onClick={() => window.open(v.paperImage)}>
                                                        <FaEye />
                                                    </button>
                                                    <button
                                                        className="publishBtn"
                                                        title="Publish"
                                                        onClick={() => publishThePaper(v._id, setPapers)}
                                                    >
                                                        <FaCheckCircle />
                                                    </button>
                                                    <button
                                                        className="rejectBtn"
                                                        title="Reject"
                                                        onClick={() => rejectThePaper(v._id, setPapers)}
                                                    >
                                                        <FaTimesCircle />
                                                    </button>
                                                    <button
                                                        className="deleteBtn"
                                                        title="Delete"
                                                        onClick={() => delThePaper(v._id, setPapers)}
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                                :
                                <></>
                        }
                    </tbody>
                </table>
            </div>
        </section>
    );
};