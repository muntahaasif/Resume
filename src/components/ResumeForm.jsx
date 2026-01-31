import React from "react";
import "../styles/ResumeForm.css";

export const EMPTY_RESUME = {
  title: "",
  personal: {
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    summary: ""
  },
  education: [{ id: Date.now(), degree: "", institution: "", year: "", description: "" }],
  experience: [{ id: Date.now() + 1, title: "", company: "", duration: "", description: "" }],
  skills: [""],
  projects: [{ id: Date.now() + 2, name: "", description: "", link: "" }],
  certifications: [{ id: Date.now() + 3, name: "", issuer: "", year: "" }],
  languages: [{ id: Date.now() + 4, language: "", level: "Intermediate" }],
  templateId: "template1"
};

const ResumeForm = ({ data, onChange }) => {
  const updatePersonal = (field, value) => {
    onChange({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const updateArrayItem = (section, id, field, value) => {
    onChange({
      ...data,
      [section]: data[section].map(item => item.id === id ? { ...item, [field]: value } : item)
    });
  };

  const addItem = (section, template) => {
    onChange({ ...data, [section]: [...data[section], { id: Date.now(), ...template }] });
  };

  const removeItem = (section, id) => {
    if (data[section].length <= 1) return;
    onChange({ ...data, [section]: data[section].filter(item => item.id !== id) });
  };

  const updateSkill = (index, value) => {
    const updated = [...data.skills];
    updated[index] = value;
    onChange({ ...data, skills: updated });
  };

  const addSkill = () => onChange({ ...data, skills: [...data.skills, ""] });
  
  const removeSkill = (index) => {
    if (data.skills.length <= 1) return;
    onChange({ ...data, skills: data.skills.filter((_, i) => i !== index) });
  };

  return (
    <div className="resume-form">
      <div className="form-section">
        <h3 className="section-title">Resume Title</h3>
        <input
          type="text"
          placeholder="e.g., Software Developer Resume"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          className="form-input"
        />
      </div>

      <div className="form-section">
        <h3 className="section-title">Personal Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              placeholder="Your Name"
              value={data.personal.name}
              onChange={(e) => updatePersonal("name", e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              placeholder="your@email.com"
              value={data.personal.email}
              onChange={(e) => updatePersonal("email", e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              placeholder="+92 3XX XXX XXXX"
              value={data.personal.phone}
              onChange={(e) => updatePersonal("phone", e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input
              placeholder="City, Country"
              value={data.personal.location}
              onChange={(e) => updatePersonal("location", e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>LinkedIn</label>
            <input
              placeholder="linkedin.com/in/yourprofile"
              value={data.personal.linkedin}
              onChange={(e) => updatePersonal("linkedin", e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Portfolio/GitHub</label>
            <input
              placeholder="github.com/yourprofile"
              value={data.personal.portfolio}
              onChange={(e) => updatePersonal("portfolio", e.target.value)}
              className="form-input"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="section-title">Profile Summary</h3>
        <textarea
          placeholder="Write a brief summary about yourself..."
          value={data.personal.summary}
          onChange={(e) => updatePersonal("summary", e.target.value)}
          className="form-textarea"
          rows={4}
        />
      </div>

      <div className="form-section">
        <h3 className="section-title">Education</h3>
        {data.education.map((edu, index) => (
          <div key={edu.id} className="repeat-item">
            <div className="repeat-header">
              <span className="repeat-number">#{index + 1}</span>
              <button onClick={() => removeItem("education", edu.id)} className="remove-btn">
                Remove
              </button>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Degree</label>
                <input
                  placeholder="Bachelor of Science"
                  value={edu.degree}
                  onChange={(e) => updateArrayItem("education", edu.id, "degree", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Institution</label>
                <input
                  placeholder="University Name"
                  value={edu.institution}
                  onChange={(e) => updateArrayItem("education", edu.id, "institution", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Year</label>
                <input
                  placeholder="2018 - 2022"
                  value={edu.year}
                  onChange={(e) => updateArrayItem("education", edu.id, "year", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  placeholder="GPA, honors, etc."
                  value={edu.description}
                  onChange={(e) => updateArrayItem("education", edu.id, "description", e.target.value)}
                  className="form-input"
                />
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => addItem("education", { degree: "", institution: "", year: "", description: "" })} className="add-btn">
          + Add Education
        </button>
      </div>

      <div className="form-section">
        <h3 className="section-title">Work Experience</h3>
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="repeat-item">
            <div className="repeat-header">
              <span className="repeat-number">#{index + 1}</span>
              <button onClick={() => removeItem("experience", exp.id)} className="remove-btn">
                Remove
              </button>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Job Title</label>
                <input
                  placeholder="Software Developer"
                  value={exp.title}
                  onChange={(e) => updateArrayItem("experience", exp.id, "title", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input
                  placeholder="Company Name"
                  value={exp.company}
                  onChange={(e) => updateArrayItem("experience", exp.id, "company", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Duration</label>
                <input
                  placeholder="Jan 2020 - Present"
                  value={exp.duration}
                  onChange={(e) => updateArrayItem("experience", exp.id, "duration", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  placeholder="Describe your responsibilities and achievements..."
                  value={exp.description}
                  onChange={(e) => updateArrayItem("experience", exp.id, "description", e.target.value)}
                  className="form-textarea"
                  rows={3}
                />
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => addItem("experience", { title: "", company: "", duration: "", description: "" })} className="add-btn">
          + Add Experience
        </button>
      </div>

      <div className="form-section">
        <h3 className="section-title">Skills</h3>
        <div className="skills-container">
          {data.skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <input
                placeholder={`Skill ${index + 1}`}
                value={skill}
                onChange={(e) => updateSkill(index, e.target.value)}
                className="skill-input"
              />
              <button onClick={() => removeSkill(index)} className="skill-remove">
                ✕
              </button>
            </div>
          ))}
        </div>
        <button onClick={addSkill} className="add-btn">+ Add Skill</button>
      </div>

      <div className="form-section">
        <h3 className="section-title">Projects</h3>
        {data.projects.map((proj, index) => (
          <div key={proj.id} className="repeat-item">
            <div className="repeat-header">
              <span className="repeat-number">#{index + 1}</span>
              <button onClick={() => removeItem("projects", proj.id)} className="remove-btn">
                Remove
              </button>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Project Name</label>
                <input
                  placeholder="E-Commerce Platform"
                  value={proj.name}
                  onChange={(e) => updateArrayItem("projects", proj.id, "name", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Link</label>
                <input
                  placeholder="github.com/..."
                  value={proj.link}
                  onChange={(e) => updateArrayItem("projects", proj.id, "link", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  placeholder="Describe the project..."
                  value={proj.description}
                  onChange={(e) => updateArrayItem("projects", proj.id, "description", e.target.value)}
                  className="form-textarea"
                  rows={2}
                />
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => addItem("projects", { name: "", description: "", link: "" })} className="add-btn">
          + Add Project
        </button>
      </div>

      <div className="form-section">
        <h3 className="section-title">Certifications</h3>
        {data.certifications.map((cert, index) => (
          <div key={cert.id} className="repeat-item">
            <div className="repeat-header">
              <span className="repeat-number">#{index + 1}</span>
              <button onClick={() => removeItem("certifications", cert.id)} className="remove-btn">
                Remove
              </button>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Certification Name</label>
                <input
                  placeholder="AWS Solutions Architect"
                  value={cert.name}
                  onChange={(e) => updateArrayItem("certifications", cert.id, "name", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Issuer</label>
                <input
                  placeholder="Amazon Web Services"
                  value={cert.issuer}
                  onChange={(e) => updateArrayItem("certifications", cert.id, "issuer", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Year</label>
                <input
                  placeholder="2023"
                  value={cert.year}
                  onChange={(e) => updateArrayItem("certifications", cert.id, "year", e.target.value)}
                  className="form-input"
                />
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => addItem("certifications", { name: "", issuer: "", year: "" })} className="add-btn">
          + Add Certification
        </button>
      </div>

      <div className="form-section">
        <h3 className="section-title">Languages</h3>
        {data.languages.map((lang, index) => (
          <div key={lang.id} className="repeat-item">
            <div className="repeat-header">
              <span className="repeat-number">#{index + 1}</span>
              <button onClick={() => removeItem("languages", lang.id)} className="remove-btn">
                Remove
              </button>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Language</label>
                <input
                  placeholder="English"
                  value={lang.language}
                  onChange={(e) => updateArrayItem("languages", lang.id, "language", e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Proficiency</label>
                <select
                  value={lang.level}
                  onChange={(e) => updateArrayItem("languages", lang.id, "level", e.target.value)}
                  className="form-select"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Elementary">Elementary</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Upper Intermediate">Upper Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Native">Native</option>
                </select>
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => addItem("languages", { language: "", level: "Intermediate" })} className="add-btn">
          + Add Language
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;
