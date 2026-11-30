import React from "react";
import mock01 from "../assets/images/mock01.png";
import mock02 from "../assets/images/mock02.png";
import mock03 from "../assets/images/mock03.png";
import mock04 from "../assets/images/mock04.png";
import "../assets/styles/Project.scss";

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Projects</h1>

      <div className="projects-grid">
        <div className="project">
          <img
            src={mock01}
            className="zoom"
            alt="Temporary thumbnail for Miami Retail Sales Analysis"
            width="100%"
          />
          <h2>Miami Retail Sales Analysis</h2>
          <p>
            Analyzed retail sales data using SQL and Power BI. Cleaned and
            explored the data, developed KPIs, and examined sales trends,
            customer behaviour, and the relationship between weather and sales.
          </p>
        </div>

        <div className="project">
          <img
            src={mock02}
            className="zoom"
            alt="Temporary thumbnail for Credit Card Fraud Detection"
            width="100%"
          />
          <h2>Credit Card Fraud Detection</h2>
          <p>
            Prepared transaction data and engineered features using Python
            and Pandas. Built and evaluated Decision Tree and Random Forest
            models to identify potentially fraudulent transactions.
          </p>
        </div>

        <div className="project">
          <img
            src={mock03}
            className="zoom"
            alt="Temporary thumbnail for Crime Data Cleaning and Analysis"
            width="100%"
          />
          <h2>Crime Data Cleaning and Analysis</h2>
          <p>
            Investigated missing values and data quality issues in a crime
            dataset. Prepared the data for analysis and explored patterns while
            considering how missing information could affect the findings.
          </p>
        </div>

        <div className="project">
          <img
            src={mock04}
            className="zoom"
            alt="Temporary thumbnail for Laboratory Data Quality Analysis"
            width="100%"
          />
          <h2>Laboratory Data Quality Analysis</h2>
          <p>
            Used Excel to organize and analyze microbiological testing data
            from more than 2,000 samples. Created dashboards and reports to
            support data quality checks and communicate findings.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Project;