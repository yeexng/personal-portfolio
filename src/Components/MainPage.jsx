import { Link } from "react-router-dom";
import Particle from "./Particle";
import { TransitionGroup, CSSTransition } from "react-transition-group";
import "../Layout.css";

const MainPage = () => {
  return (
    <>
      {/* outer layer */}
      <div className="outer-box">
        {/* second-outer */}
        <div className="second-outer">
          {/* Particle Component */}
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
            <TransitionGroup component={null}>
              <CSSTransition
                classNames="fade"
                transitionEnterTimeout={500}
                transitionLeaveTimeout={300}
              >
                <div className="">
                  <div className="mb-2">
                    <Link to={"/experiences"} className="no-deco">
                      Experience
                    </Link>
                  </div>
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
              </CSSTransition>
            </TransitionGroup>
          </div>
          {/* About Section */}
          <TransitionGroup component={null}>
            <CSSTransition classNames="fade" timeout={500}>
              <div className="my-intro">
                <div className="my-intro-scroll">
                  <div className="about-me">
                    I am a Compliance & Quality Analyst with a rare dual
                    perspective: <br />
                    the analytical discipline of a Lawyer and the data-driven
                    execution mindset of a Technologist.
                  </div>
                  <br />
                  <div className="about-me">
                    With an LL.B. (Hons) background and currently pursuing CAMS
                    certification, I am trained to detect inconsistencies,
                    assess regulatory risk, and navigate complex policy
                    frameworks. Over 7 years supporting Tier-1 global tech
                    operations, I have specialized in KYB/KYC onboarding audits,
                    fraud investigation, and calibrating enforcement standards
                    on high-risk edge cases.
                  </div>
                  <br />
                  <div className="about-me">
                    I don’t approach compliance as surface-level box-ticking. I
                    analyze underlying abuse patterns, trace systemic
                    vulnerabilities to their root causes, and draft structured
                    escalation reports that strengthen long-term operational
                    controls.
                  </div>
                  <br />
                  <div className="about-me">
                    My focus is on proactive risk mitigation—leveraging SQL,
                    data analytics, and custom AI/automation workflows to
                    streamline surveillance, enhance detection accuracy, and
                    support robust governance.
                  </div>
                  <br />
                  <div className="about-me">
                    Based in Ireland with full EU/EEA work rights, I am open to
                    opportunities in AML/Financial Crime Compliance, Fraud
                    Investigation, and Risk Management.
                  </div>
                </div>
              </div>
            </CSSTransition>
          </TransitionGroup>
        </div>
      </div>
    </>
  );
};

export default MainPage;