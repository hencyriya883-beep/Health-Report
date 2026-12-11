# AI Medical Report Translator and Interpreter (Frontend)

A clean, responsive React frontend for a college project that helps ordinary people understand medical lab reports in plain English and regional languages (Kannada, Hindi, Tamil, Telugu, and Spanish) without creating fake diagnoses or modifying medical values.

## Project Structure

```
Health-Report/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── theme.css
    ├── data/
    │   └── sampleReports.js
    ├── context/
    │   └── ReportContext.jsx
    ├── components/
    │   ├── Navbar.jsx & Navbar.css
    │   ├── SampleBanner.jsx & SampleBanner.css
    │   ├── StatusBadge.jsx & StatusBadge.css
    │   ├── WorkflowStepper.jsx & WorkflowStepper.css
    │   └── Footer.jsx & Footer.css
    └── pages/
        ├── HomePage.jsx & HomePage.css
        ├── UploadPage.jsx & UploadPage.css
        ├── AnalysisPage.jsx & AnalysisPage.css
        ├── TranslationPage.jsx & TranslationPage.css
        └── SummaryPage.jsx & SummaryPage.css
```

## How to Run

1. Open a terminal inside the project folder:
   ```powershell
   cd "c:\Users\ACER\OneDrive\Desktop\project\Health-Report"
   ```
2. Install dependencies (if not already installed):
   ```powershell
   npm.cmd install
   ```
   *(Note: Using `npm.cmd` avoids PowerShell execution-policy restrictions on `npm.ps1`.)*
3. Start the development server:
   ```powershell
   npm.cmd run dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

## Note on Sample Data

This frontend prototype uses clearly labeled **Sample Data** (`src/data/sampleReports.js`). Backend OCR and AI extraction are not connected yet.
