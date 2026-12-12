import { FiArrowDownCircle, FiChevronLeft, FiFileText, FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { FaRobot } from "react-icons/fa6";
import "./preview.css";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useNavigate, useParams } from "react-router-dom";
import { downloadThePaper, getAIResponse, getPaper, verifyUserAccessToAI } from "../../ApiCalls/api_call";
import { Navbar } from "../../Components/Navbar/navbar";

export const PreviewPaper = () => {
    const [chatOpen, setChatOpen] = useState(false);
    const [paperImgs, setPaperImgs] = useState([]);
    const [fileType, setFileType] = useState("image");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState("");
    let [conversation, setConversation] = useState(null);
    let [chatLoading, setChatLoading] = useState(false);

    const id = useParams("id").id;
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            getPaper(id, setPaperImgs, setFileType, setLoading, navigate);
        }
    }, [id]);

    const handleQuery = () => {
        if (!conversation) {
            setConversation([{
                text: message,
                by: "user"
            }]);
        } else {
            setConversation((prev) => ([
                ...prev, {
                    text: message,
                    by: "user"
                }
            ]));
        }
        setMessage("");

        getAIResponse(setChatLoading, setConversation, message, id);
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <section className="previewStatusPage">
                    <div className="statusCard">
                        <div className="loadingSpinner"></div>
                        <h2>Loading Paper...</h2>
                        <p>Please wait while we prepare your paper.</p>
                    </div>
                </section>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />
                <section className="previewStatusPage">
                    <div className="statusCard">
                        <div className="statusIcon">📄</div>
                        <h2>Paper Not Available</h2>
                        <p>{error}</p>
                        <button
                            onClick={() => navigate("/pastpapers")}
                            className="backBtn"
                        >
                            Browse Papers
                        </button>
                    </div>
                </section>
            </>
        );
    }

    if (fileType === "pdf" || paperImgs.length > 0) {
        return (
            <>
                <Navbar />
                <section className={`previewPage ${chatOpen ? "chatActive" : ""}`}>
                    <section className="paperViewerSection">
                        <div className="paperViewer">
                            {
                                fileType === "pdf"
                                    ?
                                    <div className="pdfPaperCard">
                                        <span className="paperFileBadge pdf">PDF</span>
                                        <FiFileText className="pdfPaperIcon" />
                                        <h2>This paper is available as a PDF</h2>
                                        <p>PDF papers can't be previewed in the browser. Download the file to view it.</p>
                                        <button
                                            className="downloadPaperBtn"
                                            onClick={() => downloadThePaper(id)}
                                        >
                                            <FiArrowDownCircle />
                                            Download PDF
                                        </button>
                                    </div>
                                    :
                                    <div className="paperImagesStack">
                                        {
                                            paperImgs.map((img, index) => (
                                                <img
                                                    key={index}
                                                    src={img}
                                                    alt={`Past Paper ${index + 1}`}
                                                    className="paperImage"
                                                />
                                            ))
                                        }
                                    </div>
                            }
                        </div>

                        {/* AI Chat Panel */}
                        {chatOpen && (
                            <div className="solvedPaper">
                                <div className="chatHeader">
                                    <div className="chatHeaderTitle">
                                        <span className="chatHeaderIcon">🤖</span>
                                        <span>AI Explainer</span>
                                    </div>
                                    <button
                                        className="closeButton"
                                        onClick={() => setChatOpen(false)}
                                        title="Close AI Chat"
                                    >
                                        <FiX />
                                    </button>
                                </div>

                                <div className="chatBody">
                                    {
                                        (!conversation)
                                            ?
                                            <>
                                                <div className="aiChatPlaceholder">
                                                    <div className="aiIcon">🤖</div>
                                                    <p className="placeholderText">AI Solutions & Explainer</p>
                                                    <p className="placeholderSubtext">
                                                        Type the complete question from the paper into the chat box and click Send to receive a step-by-step explanation and solution.
                                                    </p>
                                                </div>
                                            </>
                                            :
                                            <>
                                                {
                                                    conversation.map((msg, i) => {
                                                        return (
                                                            <p className={`${msg.by === "user" ? "userMsg" : "aiMsg"}`} key={i}>
                                                                {/* Mark down for better readablity. */}
                                                                <ReactMarkdown>
                                                                    {msg.text}
                                                                </ReactMarkdown>
                                                            </p>
                                                        );
                                                    })
                                                }
                                                {
                                                    (chatLoading)
                                                        ?
                                                        <div className="aiMsg">
                                                            <div className="loader"></div>
                                                        </div>
                                                        :
                                                        ""
                                                }
                                            </>
                                    }
                                </div>

                                <div className="aiChatInputSection">
                                    <input
                                        type="text"
                                        className="aiChatInput"
                                        placeholder="Ask a question about this paper..."
                                        value={message}
                                        onKeyDown={(e) => { if (e.key === "Enter") { handleQuery() } }}
                                        onChange={(e) => setMessage(e.target.value)}
                                    />
                                    <button
                                        className="aiChatSendBtn"
                                        disabled={!message}
                                        onClick={() => handleQuery()}
                                    >
                                        <FiSend />
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>

                    {/* Floating AI Button */}
                    {
                        (!chatOpen)
                            ?
                            <button
                                className="floatingAIButton"
                                title="AI Explainer"
                                onClick={() => verifyUserAccessToAI(setChatOpen)}
                            >
                                <FaRobot />

                            </button>
                            :
                            <></>
                    }
                </section>
            </>
        );
    }
};