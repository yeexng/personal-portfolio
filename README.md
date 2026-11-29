# Personal Portfolio - Sam Yee Xuan Ng

This is my personal portfolio website, built with **React**, showcasing my professional background as a **Financial Crime & Compliance Specialist**, **Quality Analyst**, and **LL.B. (Hons)** graduate (currently a **CAMS Candidate**) with strong capabilities in risk analytics and workflow automation.

🚀 **Live Demo:** [https://samyxng.vercel.app/](https://samyxng.vercel.app/)

![Playwright Tests](https://github.com/yeexng/personal-portfolio/actions/workflows/playwright.yml/badge.svg)

## 🛠 Tech Stack

- **Frontend:** React, JavaScript/TypeScript, CSS Modules
- **Animation:** tsparticles (Interactive background)
- **Deployment:** Vercel
- **Test Automation & Control Verification:** Playwright
- **CI/CD:** GitHub Actions
- **Environment:** Docker

---

## 🧪 Testing & Control Verification Strategy

This project implements a robust **E2E automation suite** using Playwright. The goal is to serve as an automated **deployment confidence gate**, focusing on critical user flows, content integrity, and visual stability rather than 100% regression coverage.

### ✅ Scope
- **Navigation Sanity:** Ensuring all links and routing work as expected.
- **Critical Content Presence:** Verifying name, role, and key portfolio sections load correctly.
- **Visual Stability:** Detecting layout regressions on static elements using Visual Regression Testing.

### 🚫 Out of Scope (Intentionally Not Tested)
- **Internal Component Logic:** Covered by Unit Tests (if applicable).
- **Animations & Particle Effects:** Excluded to prevent flaky tests.
- **Dynamic Background Pixels:** Masked out during visual regression checks to ensure stability.

### 🛡️ Flakiness Mitigation
- **Disable Animations:** CSS/JS animations are disabled during test execution (`animations: 'disabled'`).
- **Dynamic Masking:** The particle background (`#tsparticles`) is masked with a solid color to ensure consistent visual diffs across environments.
- **Dockerized Execution:** Tests run inside a Docker container to eliminate OS-specific rendering inconsistencies.

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/yeexng/personal-portfolio.git](https://github.com/yeexng/personal-portfolio.git)