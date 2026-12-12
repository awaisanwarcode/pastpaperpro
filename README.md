# 📚 PastPaper Pro

> A full-stack educational platform for discovering, sharing, and learning from past papers.

🌐 **Live Website:** https://pastpaperpro.kohat.online

---

## 📌 About the Project

**PastPaper Pro** was built to solve a simple problem faced by students: finding relevant past papers can often mean asking classmates, seniors, searching through different groups, or relying on scattered resources.

The goal of PastPaper Pro is to provide a centralized platform where students can **search, preview, and download past papers**, while contributors can **upload and manage academic resources**.

The platform also includes an **AI-powered question explanation feature** to help students understand questions from uploaded papers.

This is **Version 1**, with more improvements planned.

---

## ✨ Features

### 🔐 Authentication & Accounts

* Google & GitHub social login
* Email and OTP verification
* Secure password hashing with Argon2
* JWT-based authentication
* Student and Contributor roles
* Accounts activate automatically after email verification
* Only verified accounts can sign in
* Show / hide password toggle on all password fields
* Free access to all features

### 📄 Past Papers

* Upload past papers as one image (one-sided), two images (two-sided), or a single PDF
* Image uploads up to 10 MB each; PDF uploads up to 20 MB (the size of two images)
* Cloud-based paper storage
* In-browser image preview and download-only PDF handling
* Image / PDF indicators on paper cards
* Paper downloads
* Filter papers by relevant information
* Contributor paper management
* Immediate publishing on upload
* New-paper email notification to the super admin

### 🤖 AI Integration

* AI-powered question explanations
* Question context from the selected paper
* Powered by Google Gemini 3.5 Flash-Lite
* Designed to help students understand difficult questions

### 💳 Free Access

* All features are free to use
* Unlimited paper previews and downloads
* AI-powered question explanations included

### 👨‍💼 Administration

* Account management
* Set accounts as verified or unverified (unverified users cannot sign in)
* Role management (Student, Contributor, Super Admin)
* Delete uploaded papers
* Receive new-paper upload notifications
* Contributor management

### 📧 Communication

* Email verification
* OTP delivery
* Account-related notifications
* Paper submission notifications
* New-paper notifications to the super admin
* Feedback/contact emails

---

## 🔄 Platform Workflow

```text
                    ┌─────────────────┐
                    │     Register    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Email / OTP     │
                    │ Verification    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Auto Activated  │
                    └────────┬────────┘
                             │
                  ┌──────────┴──────────┐
                  │                     │
                  ▼                     ▼
             ┌─────────┐          ┌────────────┐
             │ Student │          │ Contributor│
             └────┬────┘          └─────┬──────┘
                  │                     │
                  ▼                     ▼
          Search / Preview         Upload Paper
          / Download                    │
                                        ▼
                              Published Immediately
                                        │
                          ┌─────────────┴─────────────┐
                          │                           │
                          ▼                           ▼
                   Super Admin Notified         Students Access
```

> The super admin can mark an account as **unverified**, which blocks sign-in until the account is verified again.

---

## 🧑‍🎓 User Roles

### Student

Students can:

* Search past papers
* Filter available papers
* Preview papers
* Download papers for free
* Use available AI-powered learning features

### Contributor

Contributors can:

* Upload past papers
* Upload one or two page images (JPG, JPEG, PNG up to 10 MB each) or a single PDF (up to 20 MB)
* Manage their contributions
* Edit submitted papers
* Papers go live immediately after upload
* Track their uploaded resources
* Help expand the academic resource collection

### Super Admin

Administrators can:

* Manage user accounts
* Set accounts as verified or unverified (unverified users cannot sign in)
* Manage user roles
* Delete uploaded papers
* Receive new-paper email notifications
* Manage platform resources

---

## 🏗️ Architecture

PastPaper Pro follows a typical **MERN full-stack architecture**.

```text
┌─────────────────────────────┐
│          React.js           │
│         Frontend            │
└──────────────┬──────────────┘
               │
               │ REST API
               ▼
┌─────────────────────────────┐
│       Node.js + Express     │
│          Backend            │
└───────┬──────────┬──────────┘
        │          │
        │          │
        ▼          ▼
┌────────────┐  ┌─────────────┐
│  MongoDB   │  │  Cloudinary │
│  Database  │  │    Storage  │
└────────────┘  └─────────────┘
        │
        ▼
┌─────────────────────────────┐
│      External Services      │
│                             │
│ OAuth • Email • Gemini API  │
└─────────────────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend

* ⚛️ React.js
* ⚡ Vite
* 🎨 CSS
* 🧭 React Router
* 🔗 Axios
* 🎯 React Icons

### Backend

* 🟢 Node.js
* 🚂 Express.js
* 🍃 MongoDB
* 🧩 Mongoose
* 🔐 JWT
* 🔒 Argon2
* 📧 Nodemailer
* 📦 Multer
* 🤖 Google Gen AI SDK — Gemini integration

### External Services

* ☁️ Cloudinary — paper/image storage
* 🔑 Google OAuth
* 🔑 GitHub OAuth
* 🤖 Google Gemini API — AI functionality
* 📩 SMTP — email communication

---
## 🤖 AI Implementation

The AI assistant is powered by **Google Gemini 3.5 Flash-Lite** through the **Google Gen AI SDK**.

The backend builds the paper context, forwards the student's question to Gemini, and keeps the API key server-side so it is never exposed to the browser.

The AI functionality is designed to assist students with understanding questions rather than replacing their own learning.

---

## 🧠 Where AI is used

AI tools were used during development for:

* Debugging
* Understanding errors
* Exploring implementation approaches
* Code review
* UI/UX ideas
* Documentation
* Comparing alternative solutions
* Learning unfamiliar concepts

However, generated suggestions were **tested, understood, modified, and integrated according to the project's requirements**.

---

## 📁 Project Structure

A simplified structure of the project:

```text
PastPaperPro/
│
├── Frontend/
│   ├── src/
│   │   ├── ApiCalls/
│   │   ├── Components/
│   │   ├── Context/
│   │   ├── Pages/
│   │   ├── Store/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
├── Backend/
│   ├── Config/
│   ├── Controller/
│   ├── HelperFuns/
│   ├── Middlewares/
│   ├── Models/
│   ├── Router/
│   ├── Templates/
│   ├── Utils/
│   ├── .env
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

> The exact structure may vary as the project continues to evolve.

---

# 🚀 Getting Started

## Prerequisites

Make sure you have installed:

* [Node.js](https://nodejs.org/)
* MongoDB / MongoDB Atlas
* Git

---

## 1. Clone the Repository

```bash
git clone https://github.com/awaisanwarcode/pastpaperpro.git

cd PastPaperPro
```

---

## 2. Install Frontend Dependencies

```bash
cd Frontend
npm install
```

---

## 3. Install Backend Dependencies

Open another terminal:

```bash
cd Backend
npm install
```

---

# ⚙️ Environment Variables

Both the **backend** and **frontend** require their own `.env` file.

## Backend `.env` (`Backend/.env`)

Create the file and add the following variables:

```env
PORT=5000

DB_URL=your_mongodb_connection_string
JWTKEY=your_jwt_secret
FRONTEND_URL=http://localhost:5173
SUPER_ADMIN_ROUTE=/auth/super-Admin
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

SMTP_USER=your_email
SMTP_PASS=your_email_app_password
SUPER_ADMIN_EMAIL=super_admin_email

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/google/callback

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_REDIRECT_URI=http://localhost:5000/github/callback

GEMINI_API_KEY=your_gemini_api_key
```

## Frontend `.env` (`Frontend/.env`)

Create the file inside the `Frontend` directory and add:

```env
VITE_API_URL=http://localhost:5000
```

The frontend `.env` is required for the frontend to reach the backend API.

**Do not use the values above as real credentials.**

`SUPER_ADMIN_EMAIL` is the address that receives new-paper upload notifications.

Keep your `.env` file private and add it to `.gitignore`:

```gitignore
.env
.env.*
node_modules/
```

---

# ▶️ Running the Project

## Start Backend

```bash
cd Backend
npm run dev
```

or, depending on your scripts:

```bash
npm start
```

## Start Frontend

```bash
cd Frontend
npm run dev
```

The development application will normally be available at:

```text
http://localhost:5173
```


---

# 🌐 Deployment

The project is currently deployed and available at:

**https://pastpaperpro.kohat.online**

The deployment process introduced several real-world challenges involving:

* Environment variables
* SMTP configuration
* API connectivity
* Production configuration
* External service integration

Working through these issues provided valuable experience beyond local development.

---

# 🧩 Challenges & Lessons Learned

### 1. AI Integration

Integrating a multimodal AI model into the paper-question workflow required careful prompt design and server-side key management. The project now uses Google Gemini 3.5 Flash-Lite through the Google Gen AI SDK.

### 2. Production Deployment

The transition from localhost to production revealed configuration and connectivity issues that were not obvious during local development.

### 3. Application Architecture

As features increased, authentication, roles, paper publishing, and AI functionality required careful separation of responsibilities.

---
# 📩 Feedback

Have a suggestion, improvement, or feature idea?

I'd love to hear it.

You can use the **Contact Us / Feedback** functionality on the platform or open an issue in the repository.

---

# 👨‍💻 Author

**Awais Anwar**

Built as a real-world full-stack project to solve a problem I personally experienced as a student and to learn how modern web applications are designed, secured, integrated, tested, and deployed.

---

## 📜 License

Copyright © 2026 PastPaper Pro. All rights reserved.
