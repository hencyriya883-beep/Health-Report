# 🩺 AI Medical Report Translator & Interpreter

### Making Medical Reports Easier to Understand Through Technology

An intelligent, multilingual medical report interpretation web application designed to help people understand laboratory test results in simple language.

The application allows users to upload medical reports, extract laboratory information, identify values outside the reference ranges printed on the report, and understand the results through simple explanations in multiple languages.

The goal is to make medical information more understandable and accessible without changing original medical values or providing unsupported medical diagnoses.

---

## 📌 Project Overview

Medical laboratory reports often contain complex terminology, abbreviations, numerical values and reference ranges that are difficult for ordinary people to understand.

This project aims to simplify that experience through a web-based application that:

- Accepts medical reports in PDF and image formats.
- Extracts text using PDF text extraction and OCR.
- Identifies laboratory test names, values, units and reference ranges.
- Compares extracted values against the reference ranges available in the report.
- Displays results as Within Range, High, Low or Needs Confirmation.
- Generates easy-to-understand explanations.
- Provides explanations in regional languages.
- Generates a downloadable report summary.

---

## ✨ Key Features

### 1. Medical Report Upload

Users can upload medical reports in the following formats:

- PDF
- JPG
- JPEG
- PNG

The application also provides sample reports for demonstration and testing.

### 2. Text Extraction and OCR

The application uses:

- **PDF.js** – Extracts text from digital PDF documents.
- **Tesseract.js** – Performs OCR on images and scanned PDF pages.

Image preprocessing is used to improve text recognition.

### 3. Medical Test Identification

The report parser identifies supported laboratory tests using predefined test names and alternative names.

Examples include:

- Hemoglobin
- RBC Count
- WBC Count
- Platelet Count
- Blood Glucose
- HbA1c
- Creatinine
- Urea
- Cholesterol
- Triglycerides
- TSH
- Vitamin D
- Vitamin B12

The knowledge base can be expanded to support additional laboratory tests.

### 4. Medical Result Analysis

For each recognised test, the application aims to display:

| Information | Description |
|---|---|
| Test Name | Name of the laboratory test |
| Result | Extracted numerical value |
| Unit | Measurement unit |
| Reference Range | Range printed in the report |
| Status | Within Range, High, Low or Needs Confirmation |
| Explanation | Simple explanation of the result |

The application uses the reference ranges available in the uploaded report rather than assuming one universal range.

Uncertain readings are flagged for manual confirmation.

### 5. Multilingual Translation

The application supports explanations in:

- English
- Kannada
- Hindi
- Tamil
- Telugu
- Spanish

The objective is to make laboratory information easier to understand for people who prefer regional languages.

Original medical values, units and reference ranges should remain unchanged during translation.

### 6. Manual Result Confirmation

If OCR cannot confidently recognise a value or reference range, users can manually confirm the information against the original report before generating an explanation.

### 7. Report Summary

Users can view an overview of extracted results, including:

- Total recognised tests.
- Results within the reference range.
- High results.
- Low results.
- Results requiring confirmation.

### 8. Downloadable Summary

The application allows users to download a text-based summary containing extracted results, explanations and important medical disclaimers.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| PDF.js | PDF text extraction |
| Tesseract.js | Optical Character Recognition |
| React Router | Page navigation |
| Lucide React | Icons |
| CSS | Styling and responsive interface |
| Node.js | JavaScript runtime |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
Health-Report/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── SampleBanner.jsx
│   │   ├── StatusBadge.jsx
│   │   └── WorkflowStepper.jsx
│   │
│   ├── context/
│   │   └── ReportContext.jsx
│   │
│   ├── data/
│   │   ├── sampleReports.js
│   │   └── testKnowledgeBase.js
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── UploadPage.jsx
│   │   ├── AnalysisPage.jsx
│   │   ├── TranslationPage.jsx
│   │   └── SummaryPage.jsx
│   │
│   ├── utils/
│   │   ├── documentExtractor.js
│   │   ├── reportParser.js
│   │   └── translator.js
│   │
│   ├── styles/
│   │   └── theme.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── tests/
│   ├── realPdfExtraction.test.mjs
│   └── reportPipeline.test.mjs
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/hencyriya883-beep/Health-Report.git
```

### Step 2: Navigate to the Project Folder

```bash
cd Health-Report
```

### Step 3: Install Dependencies

```bash
npm install
```

**Windows PowerShell users:** If PowerShell blocks `npm.ps1`, use:

```powershell
npm.cmd install
```

### Step 4: Start the Development Server

```powershell
npm.cmd run dev
```

### Step 5: Open the Application

Open the local URL displayed in the terminal.

Usually:

```text
http://localhost:5173
```

---

## 🧪 Running Tests

The project includes automated tests for report parsing and PDF extraction.

Run the tests using:

```powershell
npm.cmd test
```

To create a production build:

```powershell
npm.cmd run build
```

To preview the production build:

```powershell
npm.cmd run preview
```

---

## 🔄 Application Workflow

```text
          Upload Medical Report
                   |
                   v
          PDF / Image Extraction
                   |
                   v
             OCR Processing
                   |
                   v
          Medical Test Recognition
                   |
                   v
       Extract Values, Units and Ranges
                   |
                   v
           Result Classification
                   |
          ---------------------
          |         |         |
        HIGH       LOW     WITHIN RANGE
          |         |         |
          ---------------------
                   |
          Manual Confirmation
           When Necessary
                   |
                   v
        Simple English Explanation
                   |
                   v
         Regional Translation
                   |
                   v
          Downloadable Summary
```

---

## 🔐 Privacy and Medical Safety

This project is designed as an educational medical-information interpretation tool.

Important considerations:

- Original medical values should not be modified.
- Uncertain OCR readings should not be treated as confirmed results.
- Reference ranges should be taken from the uploaded report whenever available.
- The application does not replace professional medical consultation.
- No medical diagnosis or medication recommendation should be generated from laboratory values alone.
- Use synthetic or de-identified reports during development and testing.

The current implementation performs document processing in the browser and does not require a project backend for its extraction workflow.

---

## 🚧 Current Limitations and Future Improvements

The project is under active development.

Planned improvements include:

- Expanding the medical test knowledge base.
- Improving OCR accuracy for different laboratory report layouts.
- Better recognition of decimal points and numerical values.
- Improved extraction of table columns and reference ranges.
- Support for more scanned PDF pages.
- Improved recognition of unknown laboratory tests.
- More comprehensive automated testing.
- Improved multilingual medical explanations.
- Better handling of different laboratory units and abbreviations.
- Additional validation to reduce incorrect medical result classification.

---

## 🎯 Project Objective

The main objective is to make medical laboratory reports easier to understand by combining document processing, text recognition, medical test identification and multilingual explanations.

The project focuses on improving accessibility, clarity and understanding of medical laboratory information.

---

## 👩‍💻 Development

**Project Name:** AI Medical Report Translator and Interpreter

**Repository:** [Health-Report](https://github.com/hencyriya883-beep/Health-Report)

**Domain:** Artificial Intelligence, Machine Learning and Web Development

**Project Type:** Educational Web Application

---

## ⚠️ Disclaimer

This application is intended for educational and informational purposes only.

It is not a medical diagnostic system. Laboratory results must be interpreted by qualified healthcare professionals in the context of the individual's health and clinical history.