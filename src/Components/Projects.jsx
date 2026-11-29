import { Card, Badge } from "react-bootstrap";
import Masonry from "react-masonry-css";
import "../Layout.css";
import { Link } from "react-router-dom";
import Particle from "./Particle";
import { useState, useEffect } from "react";

const ProjectArray = [
  {
    image: "/assets/Irelandinfo.png",
    title: "Ireland Immigrant Information Hub (NEIC-Funded)",
    link: "https://irelandinfo.ie/",
    documentation:
      "https://drive.google.com/drive/folders/1mkr5Zl8vLu_MiLb1s211qX5U3bsP2QqR?usp=sharing",
    tags: [
      "Project Governance",
      "Grant Compliance (€5,000 NEIC)",
      "Stakeholder Management",
      "Public-Sector Reporting",
      "Operations Delivery",
    ],
    about:
      "Led end-to-end project governance and delivery for a €5,000 North East Inner City (NEIC) government-funded community initiative. Managed budget accountability, regulatory stakeholder reporting, web platform launch (irelandinfo.ie), public workshops, and a dedicated migrant support hotline.",
  },
  {
    image: "/assets/E2E.png",
    title: "Automated Quality & CI/CD Control Suite",
    link: "https://github.com/yeexng/personal-portfolio/actions",
    tags: [
      "Playwright",
      "TypeScript",
      "GitHub Actions (CI/CD)",
      "Control Testing",
      "Workflow Automation",
    ],
    about:
      "Designed and implemented an automated control-testing suite using Playwright and TypeScript, integrated into a GitHub Actions CI/CD pipeline to validate critical user workflows, enforce quality gates, and prevent operational regressions on every deployment.",
  },
  {
    image: "/assets/Sauce&Spoon.png",
    title: "Enterprise Rollout & Risk Governance Capstone",
    tags: [
      "Project Management",
      "Risk & Stakeholder Analysis",
      "Agile Governance",
      "Process Implementation",
    ],
    documentation:
      "https://drive.google.com/drive/folders/1NZ6MSn8TXJgLxWNqr6FFItsA-dthPJTX?usp=sharing",
    about:
      "Google Project Management Capstone: directed a structured operational rollout plan involving project charter creation, cross-functional stakeholder mapping, risk mitigation timelines, and Agile governance frameworks.",
  },
  {
    image: "/assets/Travelone.png",
    title: "Full-Stack Architecture & Data Modeling (Travelone)",
    tags: [
      "TypeScript",
      "React",
      "Node.js",
      "Database Design",
      "System Architecture",
    ],
    documentation: "https://github.com/yeexng/Travelone_FE",
    about:
      "Engineered a full-stack web application featuring structured user profile verification, preference-matching logic, and database integration—demonstrating end-to-end technical literacy in data schemas and system workflows.",
  },
];

const Projects = () => {
  const [columns, setColumns] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      // If the screen width is less than or equal to 600px, set columns to 1
      setColumns(window.innerWidth <= 600 ? 1 : 2);
    };

    // Attach the event listener for window resize
    window.addEventListener("resize", handleResize);

    // Call the handleResize function initially to set the columns based on the initial screen size
    handleResize();

    // Cleanup: remove the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
              <div className="mb-2">
                <Link to={"/experiences"} className="no-deco">
                  Experience
                </Link>
              </div>
              <div className="mb-2 current-page">Projects</div>
              <div className="mb-2">
                <Link to={"/contact"} className="no-deco">
                  Contact
                </Link>
              </div>
            </div>
          </div>

          <div className="masonry-div">
            <div className="masonry-scroll">
              <Masonry
                breakpointCols={columns}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
              >
                {ProjectArray &&
                  ProjectArray.map((posts) => {
                    return (
                      <div
                        key={posts.title}
                        className="content-secret-card my-masonry-grid_item p-1 mb-4"
                        onClick={() => {
                          const targetUrl = posts.link || posts.documentation;
                          if (targetUrl) {
                            window.open(targetUrl, "_blank");
                          }
                        }}
                      >
                        <Card className="card-no-border card-item">
                          <Card.Img
                            variant="top"
                            src={posts.image}
                            className="card-img"
                          />
                          <Card.Body className="card-body-div">
                            <Card.Title className="font-s secret-post-title">
                              {posts.title}
                            </Card.Title>
                            <Card.Text>{posts.about}</Card.Text>

                            {/* Links Section */}
                            <div className="mb-2">
                              {posts.link && (
                                <a
                                  href={posts.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-sm btn-outline-primary mr-2"
                                  onClick={(e) => e.stopPropagation()} // prevent parent card click
                                >
                                  Visit Site
                                </a>
                              )}
                              {posts.documentation && (
                                <a
                                  href={posts.documentation}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn-sm btn-outline-secondary"
                                  onClick={(e) => e.stopPropagation()} // prevent parent card click
                                >
                                  View Docs
                                </a>
                              )}
                            </div>

                            <div className="badge-container">
                              {posts.tags.map((tag, index) => (
                                <Badge
                                  key={index}
                                  variant="secondary"
                                  className="mr-1"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </Card.Body>
                        </Card>
                      </div>
                    );
                  })}
              </Masonry>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Projects;