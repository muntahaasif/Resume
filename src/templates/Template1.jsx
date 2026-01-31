import React from "react";
import "../styles/Template1.css";

const Template1 = ({ data }) => {
  const personal = data?.personal || {};
  const education = data?.education || [];
  const experience = data?.experience || [];
  const skills = (data?.skills || []).filter(Boolean);
  const projects = data?.projects || [];
  const certifications = data?.certifications || [];
  const languages = data?.languages || [];

  return (
    <div className="template1">
      <div className="t1-header">
        <h1 className="t1-name">{personal.name || "Your Name"}</h1>
        <div className="t1-contact">
          {personal.email && <span>📧 {personal.email}</span>}
          {personal.phone && <span>📞 {personal.phone}</span>}
          {personal.location && <span>📍 {personal.location}</span>}
        </div>
        <div className="t1-links">
          {personal.linkedin && <span>💼 {personal.linkedin}</span>}
          {personal.portfolio && <span>🌐 {personal.portfolio}</span>}
        </div>
      </div>

      <div className="t1-divider"></div>

      {personal.summary && (
        <div className="t1-section">
          <h2 className="t1-section-title">Profile Summary</h2>
          <p className="t1-summary">{personal.summary}</p>
        </div>
      )}

      {experience.some(e => e.title || e.company) && (
        <div className="t1-section">
          <h2 className="t1-section-title">Work Experience</h2>
          {experience.filter(e => e.title || e.company).map(exp => (
            <div key={exp.id} className="t1-entry">
              <div className="t1-entry-header">
                <span className="t1-entry-title">{exp.title || "Job Title"}</span>
                <span className="t1-entry-date">{exp.duration}</span>
              </div>
              {exp.company && <div className="t1-entry-company">{exp.company}</div>}
              {exp.description && <p className="t1-entry-desc">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education.some(e => e.degree || e.institution) && (
        <div className="t1-section">
          <h2 className="t1-section-title">Education</h2>
          {education.filter(e => e.degree || e.institution).map(edu => (
            <div key={edu.id} className="t1-entry">
              <div className="t1-entry-header">
                <span className="t1-entry-title">{edu.degree || "Degree"}</span>
                <span className="t1-entry-date">{edu.year}</span>
              </div>
              {edu.institution && <div className="t1-entry-company">{edu.institution}</div>}
              {edu.description && <p className="t1-entry-desc">{edu.description}</p>}
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div className="t1-section">
          <h2 className="t1-section-title">Skills</h2>
          <div className="t1-skills">
            {skills.map((skill, i) => (
              <span key={i} className="t1-skill">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {projects.some(p => p.name) && (
        <div className="t1-section">
          <h2 className="t1-section-title">Projects</h2>
          {projects.filter(p => p.name).map(proj => (
            <div key={proj.id} className="t1-entry">
              <div className="t1-entry-header">
                <span className="t1-entry-title">{proj.name}</span>
                {proj.link && <span className="t1-entry-link">{proj.link}</span>}
              </div>
              {proj.description && <p className="t1-entry-desc">{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {certifications.some(c => c.name) && (
        <div className="t1-section">
          <h2 className="t1-section-title">Certifications</h2>
          {certifications.filter(c => c.name).map(cert => (
            <div key={cert.id} className="t1-entry">
              <div className="t1-entry-header">
                <span className="t1-entry-title">{cert.name}</span>
                <span className="t1-entry-date">{cert.year}</span>
              </div>
              {cert.issuer && <div className="t1-entry-company">{cert.issuer}</div>}
            </div>
          ))}
        </div>
      )}

      {languages.some(l => l.language) && (
        <div className="t1-section">
          <h2 className="t1-section-title">Languages</h2>
          <div className="t1-languages">
            {languages.filter(l => l.language).map(lang => (
              <div key={lang.id} className="t1-language">
                <span className="t1-lang-name">{lang.language}</span>
                <span className="t1-lang-level">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Template1;
