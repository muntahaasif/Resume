import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import Navbar from "../components/Navbar";
import ResumeForm from "../components/ResumeForm";
import Template1 from "../templates/Template1";
import Template2 from "../templates/Template2";
import "../styles/CreateEdit.css";

const EditResume = () => {
  const { resumeId } = useParams();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
            setError("You don't have permission to edit this resume");
            setLoading(false);
            return;
          }

          const ensureIds = (arr) =>
            (arr || []).map((item, i) => ({ ...item, id: item.id || Date.now() + i }));

          setResumeData({
            ...data,
            education: ensureIds(data.education),
            experience: ensureIds(data.experience),
            projects: ensureIds(data.projects),
            certifications: ensureIds(data.certifications),
            languages: ensureIds(data.languages),
            skills: data.skills || [""]
          });
        } else {
          setError("Resume not found");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Error loading resume");
      } finally {
        setLoading(false);
      }
    };

    if (user && resumeId) fetchResume();
  }, [resumeId, user]);

  const handleSave = async () => {
    if (!resumeData?.title?.trim()) {
      alert("Please enter a resume title");
      return;
    }

    setSaving(true);

    try {
      const docRef = doc(db, "resumes", resumeId);
      await updateDoc(docRef, {
        ...resumeData,
        updatedAt: serverTimestamp()
      });

      alert("Resume updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Update error:", err);
      alert("Error updating resume");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="create-edit-page">
        <Navbar />
        <div className="loading-center">
          <p>⏳ Loading resume...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="create-edit-page">
        <Navbar />
        <div className="loading-center">
          <p className="error-text">❌ {error}</p>
          <button onClick={() => navigate("/dashboard")} className="back-btn">
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="create-edit-page">
      <Navbar />

      <div className="action-bar">
        <div>
          <h1 className="page-title">Edit Resume</h1>
          <p className="page-subtitle">Editing "{resumeData?.title || "Untitled"}"</p>
        </div>
        <div className="action-buttons">
          <button onClick={() => navigate(`/preview/${resumeId}`)} className="preview-btn">
            👁️ Preview
          </button>
          <button onClick={handleSave} className="save-btn" disabled={saving}>
            {saving ? "⏳ Saving..." : "💾 Save Changes"}
          </button>
        </div>
      </div>

      <div className="main-layout">
        <div className="left-panel">
          <div className="template-picker">
            <h3>🎨 Switch Template</h3>
            <div className="template-buttons">
              <button
                onClick={() => setResumeData({ ...resumeData, templateId: "template1" })}
                className={`template-btn ${resumeData.templateId === "template1" ? "active" : ""}`}
              >
                📄 Classic
              </button>
              <button
                onClick={() => setResumeData({ ...resumeData, templateId: "template2" })}
                className={`template-btn ${resumeData.templateId === "template2" ? "active" : ""}`}
              >
                🎨 Modern
              </button>
            </div>
          </div>

          <ResumeForm data={resumeData} onChange={setResumeData} />
        </div>

        <div className="right-panel">
          <div className="preview-header">
            <h3>👁️ Live Preview</h3>
            <span className="preview-badge">
              {resumeData.templateId === "template1" ? "Classic" : "Modern"}
            </span>
          </div>

          <div className="preview-container">
            <div className="preview-scale">
              {resumeData.templateId === "template1" ? (
                <Template1 data={resumeData} />
              ) : (
                <Template2 data={resumeData} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditResume;
