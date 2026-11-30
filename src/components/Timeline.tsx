
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "../assets/styles/Timeline.scss";

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Professional Experience</h1>

        <VerticalTimeline>
          {/* Scientific Laboratory Services */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: "white", color: "rgb(39, 40, 34)" }}
            contentArrowStyle={{ borderRight: "7px solid white" }}
            date="November 2025 – October 2026"
            iconStyle={{ background: "#3988e8", color: "white" }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Laboratory Data &amp; Quality Analyst
            </h3>
            <h4 className="vertical-timeline-element-subtitle">
              Scientific Laboratory Services Limited
            </h4>
            <p>
              Aggregated and analysed microbiological testing data from more
              than 2,000 samples. Used Excel to organize results, create
              dashboards, identify contamination hotspots, and support data
              quality checks and reporting.
            </p>
          </VerticalTimelineElement>

          {/* Bewtiq */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="January 2026 – March 2026"
            iconStyle={{ background: "#3988e8", color: "white" }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Financial Data Analyst
            </h3>
            <h4 className="vertical-timeline-element-subtitle">
              Bewtiq
            </h4>
            <p>
              Analysed more than 1,200 booking records and developed a payment
              gateway dashboard. Supported financial reporting and helped
              reduce payment reconciliation turnaround time by 65%.
            </p>
          </VerticalTimelineElement>

          {/* Regina Mundi Catholic Hospital */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="March 2024 – August 2024"
            iconStyle={{ background: "#3988e8", color: "white" }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Laboratory Analyst Intern
            </h3>
            <h4 className="vertical-timeline-element-subtitle">
              Regina Mundi Catholic Hospital
            </h4>
            <p>
              Reviewed and validated more than 1,000 electronic medical
              records. Maintained calibration records for laboratory
              instruments and supported laboratory quality control procedures.
            </p>
          </VerticalTimelineElement>

          {/* Appen */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="October 2019 – May 2020"
            iconStyle={{ background: "#3988e8", color: "white" }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">
              Data Annotator
            </h3>
            <h4 className="vertical-timeline-element-subtitle">
              Appen
            </h4>
            <p>
              Performed data annotation and labelling tasks according to
              project guidelines. Focused on accuracy, consistency, and
              maintaining data quality for AI and machine-learning datasets.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
