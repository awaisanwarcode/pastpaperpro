import {
    FiBookOpen,
    FiEye,
    FiEdit2,
    FiTrash2
} from "react-icons/fi";

import "./contributions.css";
import { useEffect, useState } from "react";
import { delPaper, getContributions } from "../../../../ApiCalls/api_call";
import { useNavigate } from "react-router-dom";

export const Contributions = ({ setSubPage }) => {
    let [papers, setPapers] = useState(null);
    let [loading, setLoading] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        getContributions(setPapers, setLoading)
    }, []);
    return (
        <section className="contributionsPage">
            {
                (papers)
                    ?
                    <div className="contributionsGrid">
                        {
                            papers.map((paper) => (
                                <div
                                    className="paperCard"
                                    key={paper._id}
                                >
                                    <div className="paperTitle">
                                        <FiBookOpen />
                                        <h3>
                                            {paper.subject}
                                        </h3>
                                    </div>
                                    <div className="paperDetails">
                                        <div>
                                            <span>Course Code</span>
                                            <p>{paper.code}</p>
                                        </div>
                                        <div>
                                            <span>Discipline</span>
                                            <p>{paper.discipline}</p>
                                        </div>
                                        <div>
                                            <span>Semester</span>
                                            <p>{paper.semester}</p>
                                        </div>
                                        <div>
                                            <span>Academic Year</span>
                                            <p>{paper.year}</p>
                                        </div>
                                        <div>
                                            <span>Paper Type</span>
                                            <p>{paper.type}</p>
                                        </div>
                                        <div>
                                            <span>Paper Status</span>
                                            <p className={`paperStatus ${paper.status}`}>{paper.status}</p>
                                        </div>
                                    </div>
                                    <div className="paperActions">
                                        <button title="Preview" onClick={() => window.open(`${paper.paperImage}`, "_blank")}>
                                            <FiEye />
                                        </button>
                                        <button title="Edit" onClick={() => { navigate(`/contribute?id=${paper._id}`); setSubPage("contributionForm") }}>
                                            <FiEdit2 />
                                        </button>
                                        <button
                                            className="deleteBtn"
                                            title="Delete"
                                            onClick={() => delPaper(paper._id, paper.contributor_id, setPapers, setLoading)}
                                            disabled={loading}
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    :
                    <div className="emptyContributions">

                        <div className="emptyIcon">
                            <FiBookOpen />
                        </div>
                        <h2>No Contributions Yet</h2>
                        <p>
                            You haven't uploaded any past papers yet.
                            Start contributing to help other students.
                        </p>
                        <button
                            onClick={() => {
                                setSubPage("contributionForm");
                                navigate("/contribute");
                            }}
                        >
                            Upload Your First Paper
                        </button>
                    </div>
            }
        </section>
    );
};