import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faDatabase } from "@fortawesome/free-solid-svg-icons";
import { faPython } from "@fortawesome/free-brands-svg-icons";
import Chip from "@mui/material/Chip";
import "../assets/styles/Expertise.scss";

const analysisSkills = [
  "Excel",
  "Power BI",
  "Data Cleaning",
  "Data Visualization",
  "KPI Reporting",
];

const dataSkills = [
  "SQL",
  "Data Querying",
  "Data Transformation",
  "Data Modeling",
  "PostgreSQL",
];

const pythonSkills = [
  "Python",
  "Pandas",
  "Scikit-learn",
  "Exploratory Data Analysis",
  "Machine Learning",
];

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Skills</h1>

        <div className="skills-grid">
          <div className="skill">
            <FontAwesomeIcon icon={faChartLine} size="3x" />
            <h3>Data Analysis & Visualization</h3>
            <p>
              I use data analysis and visualization tools to clean, explore,
              and present data. My focus is on identifying patterns, tracking
              performance, and communicating useful insights.
            </p>
            <div className="flex-chips">
              <span className="chip-title">Tools & skills:</span>
              {analysisSkills.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faDatabase} size="3x" />
            <h3>SQL & Data Management</h3>
            <p>
              I use SQL to retrieve, combine, and organize data from
              databases. I focus on preparing reliable datasets for analysis
              and reporting.
            </p>
            <div className="flex-chips">
              <span className="chip-title">Tools & skills:</span>
              {dataSkills.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faPython} size="3x" />
            <h3>Python & Machine Learning</h3>
            <p>
              I use Python libraries to prepare and explore datasets, engineer
              features, and build and evaluate machine-learning models.
            </p>
            <div className="flex-chips">
              <span className="chip-title">Tools & skills:</span>
              {pythonSkills.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;