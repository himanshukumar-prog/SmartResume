# SmartResume

A browser-based resume builder with eight layout options. No AI service, API key, account, or backend is required.

## Features
- Eight resume layouts: Classic Professional, Modern Professional, Fresher / Graduate, Software Developer, Executive Resume, Minimalist Resume, Data Analyst, and Business / Administration.
- Resume editor for personal details, summary, work experience, education, skills, projects, certifications, and languages.
- Live preview and template switching.
- Save and manage multiple resumes using browser LocalStorage.
- Print or save the resume as PDF using the browser print dialog.
- Responsive dashboard and editor.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build for production
```bash
npm run build
npm run preview
```

## Data and privacy
Resume data is stored in LocalStorage in the current browser. It is not sent to a server. Clearing browser site data can remove saved resumes. Use the editor's **Download PDF** button and select **Save as PDF** in the print dialog.

## ATS note
The templates use text-based, mostly single-column structures and standard section headings. ATS parsing varies by employer and software; no template can guarantee a particular parsing or screening result. Review the exported PDF before applying.
