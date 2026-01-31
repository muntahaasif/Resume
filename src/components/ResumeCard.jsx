import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ResumeCard.css";

const ResumeCard = ({ resume, onDelete }) => {
  const navigate = useNavigate();

  const formatDate = (timestamp) => {
    if (!timestamp) return "Just now";
    const date = new Date(timestamp.seconds ? timestamp.seconds * 1000 : timestamp);
    return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
  };

  const getTemplateName = (templateId) => {
    return templateId === "template2" ? "Modern" : "Classic";
  };

  return (
    <div className="resume-card">
      <div className="card-header">
        <div className="card-icon">📄</div>
        <div className="card-info">
          <h3 className="card-title">{resume.title || "Untitled Resume"}</h3>
          <span className="card-date">{formatDate(resume.createdAt)}</span>
        </div>
      </div>

      <div className="card-template">
        🎨 {getTemplateName(resume.templateId)} Template
      </div>

      <div className="card-stats">
        <span className="stat-item">👤 {resume.personal?.name || "No name"}</span>
        <span className="stat-item">🛠️ {(resume.skills || []).filter(Boolean).length} skills</span>
      </div>

      <div className="card-actions">
        <button onClick={() => navigate(`/edit/${resume.id}`)} className="action-btn edit-btn">
          ✏️ Edit
        </button>
        <button onClick={() => navigate(`/preview/${resume.id}`)} className="action-btn preview-btn">
          👁️ Preview
        </button>
        <button onClick={() => onDelete(resume.id)} className="action-btn delete-btn">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;
