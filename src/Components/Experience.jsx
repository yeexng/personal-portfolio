import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faStar,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import React from "react";
import { Link } from "react-router-dom";
import Particle from "./Particle";
import "../Layout.css";

const workIcon = {
  icon: <FontAwesomeIcon icon={faBriefcase} />,
  iconStyle: { background: "rgb(33, 150, 243)", color: "rgb(222,222,222)" },
};
const schoolIcon = {
  icon: <FontAwesomeIcon icon={faGraduationCap} />,
  iconStyle: { background: "rgb(233, 30, 99)", color: "rgb(222,222,222)" },
};
const starIcon = {
  icon: <FontAwesomeIcon icon={faStar} />,
  iconStyle: { background: "rgb(16, 204, 82)", color: "rgb(222,222,222)" },
};

const timeline = [
  {
    icon: workIcon,
    date: "Nov 2025 - Present",
    title: "Quality Analyst – Compliance & Risk Operations (Meta Project)",
    place: "Covalen Solutions | Dublin, Ireland",
    desc: "Executing independent quality audits on KYB (Business Verification) and KYC (User Identity Verification) onboarding workflows. Investigating complex fraud networks and high-risk policy violations, partnering directly with Meta FTEs on policy calibration, and leveraging SQL and custom LLM workflows to mitigate operational and financial crime risks.",
  },
  {
    icon: schoolIcon,
    date: "2026 - Present",
    title: "Certified Anti-Money Laundering Specialist (CAMS) – Candidate",
    place: "ACAMS",
    desc: "Pursuing the global gold-standard certification in Anti-Money Laundering (AML), Counter-Terrorist Financing (CTF), KYC/CDD due diligence, sanctions compliance, and financial crime risk management.",
  },
  {
    icon: workIcon,
    date: "Dec 2019 - Nov 2025",
    title: "Community Operations Analyst (Meta Project)",
    place: "Covalen Solutions | Dublin, Ireland",
    desc: "Executed high-volume account and entity reviews across global markets, identifying and mitigating fraud, identity impersonation, and coordinated abuse networks within strict SLAs. Conducted root-cause analysis on escalated edge cases and consistently exceeded quality KPIs, earning promotion to Quality Analyst.",
  },
  {
    icon: schoolIcon,
    date: "Jan 2025 - March 2025",
    title: "Google Project Management: Professional Certificate",
    place: "Coursera - Google",
    desc: "Practical program covering project governance, lifecycle management, Agile/Waterfall methodologies, stakeholder alignment, and risk tracking from initiation to closure.",
  },
  {
    icon: schoolIcon,
    date: "Feb 2024 - July 2024",
    title: "Google Data Analytics Professional Certificate",
    place: "Coursera - Google",
    desc: "Gained hands-on skills across the data lifecycle—including data collection, cleaning, root-cause analysis, and visualization—using SQL, spreadsheets, and R programming.",
  },
  {
    icon: workIcon,
    date: "June 2023 - May 2024",
    title: "Volunteer Career Programme Project Manager",
    place: "Cantonese in Ireland (NGO) | Dublin, Ireland",
    desc: "Managed a €5,000 North East Inner City (NEIC) government-funded community project (irelandinfo.ie), overseeing budget accountability, regulatory reporting, web platform delivery, public workshops, and a dedicated support hotline.",
  },
  {
    icon: schoolIcon,
    date: "Nov 2022 - May 2023",
    title: "Full Stack Web Development & Automation",
    place: "EPICODE",
    desc: "Built technical foundations in React, TypeScript, Node.js, PostgreSQL/SQL, and end-to-end automated testing (Playwright & CI/CD), supporting data-driven workflow automation.",
  },
  {
    icon: schoolIcon,
    date: "Sep 2016 - May 2019",
    title: "Bachelor of Laws – LL.B. (Hons)",
    place: "Griffith College Dublin",
    desc: "Legal Studies, Irish Law, Civil Law, Criminal Law, and regulatory statutory interpretation.",
  },
  {
    icon: schoolIcon,
    date: "May 2014 - Dec 2015",
    title: "GCE A-Level",
    place: "Taylor's College",
    desc: "Mathematics, Economics, Law, and Sociology.",
  },
  { icon: starIcon },
];

const Experience = () => {
  return (
    <>
      {/* outer layer */}
      <div className="outer-box">
        {/* second-outer */}
        <div className="second-outer">
          <Particle />

          {/* Left Nav Bar */}
          <div className="side-nav">
            <div className="name-div">
              <Link to={"/"} className="no-deco">
                <h1 className="name mb-0">Sam YX Ng</h1>
              </Link>
              <p>
                Financial Crime & Compliance Specialist | LL.B. (Hons) | CAMS
                Candidate | Risk Analytics
              </p>
            </div>

            <div className="">
              <div className="mb-2 current-page">Experience</div>
              <div className="mb-2">
                <Link to={"/projects"} className="no-deco">
                  Projects
                </Link>
              </div>
              <div className="mb-2">
                <Link to={"/contact"} className="no-deco">
                  Contact
                </Link>
              </div>
            </div>
          </div>
          <div className="timeline-div">
            <div className="timeline-scroll">
              <VerticalTimeline>
                {timeline.map((t, i) => {
                  const contentStyle =
                    i === 0
                      ? {
                          background: "rgb(60, 60, 60)",
                          color: "rgb(222,222,222)",
                        }
                      : undefined;
                  const arrowStyle =
                    i === 0
                      ? { borderRight: "7px solid  rgb(33, 150, 243)" }
                      : undefined;

                  return (
                    <VerticalTimelineElement
                      key={i}
                      className="vertical-timeline-element--work"
                      contentStyle={contentStyle}
                      contentArrowStyle={arrowStyle}
                      date={t.date}
                      {...t.icon}
                    >
                      {t.title ? (
                        <React.Fragment>
                          <h3 className="vertical-timeline-element-title">
                            {t.title}
                          </h3>
                          {t.subtitle && (
                            <h4 className="vertical-timeline-element-subtitle">
                              {t.subtitle}
                            </h4>
                          )}
                          {t.place && <p>{t.place}</p>}
                          {t.desc && <p>{t.desc}</p>}
                        </React.Fragment>
                      ) : undefined}
                    </VerticalTimelineElement>
                  );
                })}
              </VerticalTimeline>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Experience;