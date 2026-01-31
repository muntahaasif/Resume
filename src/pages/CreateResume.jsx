import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import Navbar from "../components/Navbar";
import ResumeForm, { EMPTY_RESUME } from "../components/ResumeForm";
import Template1 from "../templates/Template1";
import Template2 from "../templates/Template2";
import "../styles/CreateEdit.css";

const CreateResume = () => {
  const [resumeData, setResumeData] = useState({ ...EMPTY_RESUME });
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSave = async () => {
    if (!resumeData.title?.trim()) {
      alert("Please enter a resume title");
      return;
    }
    if (!resumeData.personal?.name?.trim()) {
      alert("Please enter your name");
      return;
    }

    setSaving(true);

    try {
      await addDoc(collection(db, "resumes"), {
        userId: user.uid,
        ...resumeData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      alert("Resume saved successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Save error:", error);
      alert("Error saving resume: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="create-edit-page">
      <Navbar />

      <div className="action-bar">
        <div>
          <h1 className="page-title">Create New Resume</h1>
          <p className="page-subtitle">Fill in the form and see live preview</p>
        </div>
        <button onClick={handleSave} className="save-btn" disabled={saving}>
          {saving ? "⏳ Saving..." : "💾 Save Resume"}
        </button>
      </div>

      <div className="main-layout">
        <div className="left-panel">
          <div className="template-picker">
            <h3>🎨 Choose Template</h3>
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

export default CreateResume;
