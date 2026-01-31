import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebase";
import Navbar from "../components/Navbar";
import ResumeCard from "../components/ResumeCard";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTemplate, setFilterTemplate] = useState("all");
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const q = query(collection(db, "resumes"), where("userId", "==", user.uid));
        const snapshot = await getDocs(q);

        const resumeList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        resumeList.sort((a, b) => {
          const dateA = a.createdAt?.seconds || 0;
          const dateB = b.createdAt?.seconds || 0;
          return dateB - dateA;
        });

        setResumes(resumeList);
        setFiltered(resumeList);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchResumes();
  }, [user]);

  useEffect(() => {
    let result = [...resumes];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(resume => {
        const titleMatch = (resume.title || "").toLowerCase().includes(term);
        const skillsMatch = (resume.skills || []).some(skill => skill.toLowerCase().includes(term));
        const nameMatch = (resume.personal?.name || "").toLowerCase().includes(term);
        return titleMatch || skillsMatch || nameMatch;
      });
    }

    if (filterTemplate !== "all") {
      result = result.filter(resume => resume.templateId === filterTemplate);
    }

    setFiltered(result);
  }, [searchTerm, filterTemplate, resumes]);

  const handleDelete = async (resumeId) => {
    if (!window.confirm("Are you sure you want to delete this resume permanently?")) {
      return;
    }

    try {
      await deleteDoc(doc(db, "resumes", resumeId));
      setResumes(prev => prev.filter(r => r.id !== resumeId));
      setFiltered(prev => prev.filter(r => r.id !== resumeId));
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error deleting resume. Please try again.");
    }
  };

  return (
    <div className="dashboard-page">
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1 className="page-title">My Resumes</h1>
            <p className="page-subtitle">You have {resumes.length} resume{resumes.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => navigate("/create")} className="create-btn">
            📝 Create New Resume
          </button>
        </div>

        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by title, name, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <select
            value={filterTemplate}
            onChange={(e) => setFilterTemplate(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Templates</option>
            <option value="template1">Classic Professional</option>
            <option value="template2">Modern Two-Column</option>
          </select>
        </div>

        {loading ? (
          <div className="loading-box">
            <div className="spinner">⏳</div>
            <p>Loading resumes...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-box">
            <div className="empty-icon">📄</div>
            <h2 className="empty-title">
              {resumes.length === 0 ? "No resumes yet!" : "No results found"}
            </h2>
            <p className="empty-text">
              {resumes.length === 0 ? "Create your first resume today" : "Try adjusting your search"}
            </p>
            {resumes.length === 0 && (
              <button onClick={() => navigate("/create")} className="empty-btn">
                + Create First Resume
              </button>
            )}
          </div>
        ) : (
          <div className="resume-grid">
            {filtered.map(resume => (
              <ResumeCard key={resume.id} resume={resume} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
