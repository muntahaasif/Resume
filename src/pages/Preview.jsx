import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import { downloadResumePDF } from "../utils/pdfGenerator";
import Navbar from "../components/Navbar";
import Template1 from "../templates/Template1";
import Template2 from "../templates/Template2";
import "../styles/Preview.css";

const Preview = () => {
  const { resumeId } = useParams();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const docRef = doc(db, "resumes", resumeId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.userId !== user.uid) {
            setError("Access denied");
            setLoading(false);
            return;
          }
          setResumeData(data);
        } else {
          setError("Resume not found");
        }
      } catch (err) {
        setError("Error loading resume");
      } finally {
        setLoading(false);
      }
    };

    if (user && resumeId) fetchResume();
  }, [resumeId, user]);

  const handleDownload = async () => {
    setDownloading(true);
    const fileName = resumeData?.title || "Resume";
    await downloadResumePDF("resume-preview", fileName);
    setDownloading(false);
  };

  if (loading) {
    return (
      <div className="preview-page">
        <Navbar />
        <div className="center-box">
          <p>⏳ Loading preview...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="preview-page">
        <Navbar />
        <div className="center-box">
          <p className="error-text">❌ {error}</p>
          <button onClick={() => navigate("/dashboard")} className="back-btn">
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-page">
      <Navbar />

      <div className="preview-action-bar">
        <div className="action-left">
          <button onClick={() => navigate("/dashboard")} className="back-button">
            ← Back
          </button>
          <h2 className="preview-title">{resumeData?.title || "Resume Preview"}</h2>
        </div>
        <div className="action-right">
          <button onClick={() => navigate(`/edit/${resumeId}`)} className="edit-button">
            ✏️ Edit
          </button>
          <button onClick={handleDownload} className="download-button" disabled={downloading}>
            {downloading ? "⏳ Generating..." : "⬇️ Download PDF"}
          </button>
        </div>
      </div>

      <div className="preview-wrapper">
        <div id="resume-preview" className="resume-preview">
          {resumeData?.templateId === "template1" ? (
            <Template1 data={resumeData} />
          ) : (
            <Template2 data={resumeData} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Preview;
