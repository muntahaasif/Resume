import React from "react";
import "../styles/Template2.css";

const Template2 = ({ data }) => {
  const personal = data?.personal || {};
  const education = data?.education || [];
  const experience = data?.experience || [];
  const skills = (data?.skills || []).filter(Boolean);
  const projects = data?.projects || [];
  const certifications = data?.certifications || [];
  const languages = data?.languages || [];

  const getLangWidth = (level) => {
    const widths = {
      "Beginner": "20%",
      "Elementary": "35%",
      "Intermediate": "50%",
      "Upper Intermediate": "65%",
      "Advanced": "80%",
      "Native": "100%"
    };
    return widths[level] || "50%";
  };

  return (
    <div className="template2">
      <div className="t2-sidebar">
        <div className="t2-profile">
          <div className="t2-avatar">{personal.name ? personal.name.charAt(0).toUpperCase() : "?"}</div>
          <h1 className="t2-name">{personal.name || "Your Name"}</h1>
          {experience[0]?.title && <p className="t2-job-title">{experience[0].title}</p>}
        </div>

        <div className="t2-side-section">
          <h3 className="t2-side-title">Contact</h3>
          {personal.email && <div className="t2-contact-item"><span>📧</span> {personal.email}</div>}
          {personal.phone && <div className="t2-contact-item"><span>📞</span> {personal.phone}</div>}
          {personal.location && <div className="t2-contact-item"><span>📍</span> {personal.location}</div>}
          {personal.linkedin && <div className="t2-contact-item"><span>💼</span> {personal.linkedin}</div>}
          {personal.portfolio && <div className="t2-contact-item"><span>🌐</span> {personal.portfolio}</div>}
        </div>

        {skills.length > 0 && (
          <div className="t2-side-section">
            <h3 className="t2-side-title">Skills</h3>
            <div className="t2-skills">
              {skills.map((skill, i) => (
                <span key={i} className="t2-skill">{skill}</span>
              ))}
            </div>
          </div>
        )}

        {languages.some(l => l.language) && (
          <div className="t2-side-section">
            <h3 className="t2-side-title">Languages</h3>
            {languages.filter(l => l.language).map(lang => (
              <div key={lang.id} className="t2-lang-item">
                <div className="t2-lang-name">{lang.language}</div>
                <div className="t2-lang-bar-bg">
                  <div className="t2-lang-bar-fill" style={{ width: getLangWidth(lang.level) }}></div>
                </div>
                <div className="t2-lang-level">{lang.level}</div>
              </div>
            ))}
          </div>
        )}

        {certifications.some(c => c.name) && (
          <div className="t2-side-section">
            <h3 className="t2-side-title">Certifications</h3>
            {certifications.filter(c => c.name).map(cert => (
              <div key={cert.id} className="t2-cert-item">
                <div className="t2-cert-name">{cert.name}</div>
                <div className="t2-cert-detail">{cert.issuer} · {cert.year}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="t2-main">
        {personal.summary && (
          <div className="t2-main-section">
            <h2 className="t2-main-title">About Me</h2>
            <p className="t2-summary">{personal.summary}</p>
          </div>
        )}

        {experience.some(e => e.title || e.company) && (
          <div className="t2-main-section">
            <h2 className="t2-main-title">Experience</h2>
            {experience.filter(e => e.title || e.company).map(exp => (
              <div key={exp.id} className="t2-entry">
                <div className="t2-timeline-dot"></div>
                <div className="t2-entry-content">
                  <div className="t2-entry-header">
                    <span className="t2-entry-title">{exp.title || "Job Title"}</span>
                    <span className="t2-entry-date">{exp.duration}</span>
                  </div>
                  {exp.company && <div className="t2-entry-company">{exp.company}</div>}
                  {exp.description && <p className="t2-entry-desc">{exp.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {education.some(e => e.degree || e.institution) && (
          <div className="t2-main-section">
            <h2 className="t2-main-title">Education</h2>
            {education.filter(e => e.degree || e.institution).map(edu => (
              <div key={edu.id} className="t2-entry">
                <div className="t2-timeline-dot"></div>
                <div className="t2-entry-content">
                  <div className="t2-entry-header">
                    <span className="t2-entry-title">{edu.degree || "Degree"}</span>
                    <span className="t2-entry-date">{edu.year}</span>
                  </div>
                  {edu.institution && <div className="t2-entry-company">{edu.institution}</div>}
                  {edu.description && <p className="t2-entry-desc">{edu.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {projects.some(p => p.name) && (
          <div className="t2-main-section">
            <h2 className="t2-main-title">Projects</h2>
            {projects.filter(p => p.name).map(proj => (
              <div key={proj.id} className="t2-project">
                <div className="t2-project-header">
                  <span className="t2-project-name">{proj.name}</span>
                  {proj.link && <span className="t2-project-link">{proj.link}</span>}
                </div>
                {proj.description && <p className="t2-entry-desc">{proj.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Template2;
