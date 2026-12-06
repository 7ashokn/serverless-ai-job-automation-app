# 🚀 Serverless AI Job Aggregation & ATS Resume Tailoring Android App

An end-to-end, zero-cost serverless automation system that aggregates global remote and local **Cloud & DevOps** job postings daily, dynamically generates **ATS-optimized resume bullet points and cover letters** using **Google Gemini AI**, and delivers them to a custom **Android Mobile Application**.

---

## 🏗️ System Architecture

```text
[Remotive, Arbeitnow & Jobicy REST APIs] + [Gmail Job Alerts (LinkedIn / Naukri / Indeed)]
                                     │
                                     ▼
            [Google Apps Script (Automated Daily Cron Trigger)]
                                     │
                                     ▼
                      [Google Sheets Cloud Database]
                                     │
                                     ▼
        [Gemini 3.5 Flash Lite REST API (ATS Keywords, Resume & Cover Letter)]
                                     │
                                     ▼
    [Google AppSheet Android App (1-Click Apply, Status Tracker & PDF Download)]
```

---

## ✨ Key Features
* **Automated Multi-Source Job Aggregation:** Fetches targeted Cloud, DevOps, SRE, and Kubernetes roles daily via REST APIs and Gmail alert regex parsing.
* **AI-Powered ATS Resume Tailoring:** Analyzes each Job Description (JD) using the Gemini API to generate top matching ATS keywords, 4 tailored resume bullet points, and a concise cover letter pitch.
* **Serverless Cron Scheduling:** Runs automatically every morning using time-driven triggers with zero infrastructure maintenance cost.
* **Cross-Platform Android App:** Built with Google AppSheet featuring deep-link redirection to LinkedIn/Naukri apps, real-time application status tracking (`New`, `Applied`, `Interview`, `Offer`), and one-tap PDF resume downloads.

---

## 🛠️ Tech Stack
* **Automation & Scripting:** Google Apps Script (JavaScript), Time-Driven Cron Triggers
* **AI & APIs:** Google Gemini REST API, Remotive API, Arbeitnow API, Jobicy API, Gmail API
* **Database & Frontend:** Google Sheets, Google AppSheet (Android PWA/Mobile App)

---

## 👨‍💻 Author
**Ashokkumar Nellore**  
AWS Certified Solutions Architect | Cloud & DevOps Engineer  
* **GitHub:** [https://github.com](https://github.com)
* **Email:** 7ashokn@gmail.com
