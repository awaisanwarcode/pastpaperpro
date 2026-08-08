# 📚 PastPaper Pro

> A full-stack educational platform for discovering, sharing, reviewing, and learning from past papers.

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
* Account approval system
* Student and Contributor roles
* Free and Premium account types

### 📄 Past Papers

* Upload past papers
* Cloud-based paper storage
* Paper preview
* Paper downloads
* Filter papers by relevant information
* Contributor paper management
* Administrative paper review
* Paper publishing and rejection workflow

### 🤖 AI Integration

* AI-powered question explanations
* Question analysis from paper images
* Integration with Groq API
* Designed to help students understand difficult questions

### 💳 Premium Features

* Premium account system
* Payment screenshot submission
* Administrator verification
* Premium plan expiry management
* Additional access to premium features

### 👨‍💼 Administration

* Account review and approval
* Paper review and publishing
* Paper rejection with reasons
* Account management
* Contributor management
* Account type management
* User verification management

### 📧 Communication

* Email verification
* OTP delivery
* Account-related notifications
* Paper submission notifications
* Paper approval/rejection notifications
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
                    │ Admin Approval  │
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
                                  Admin Review
                                        │
                              ┌─────────┴─────────┐
                              │                   │
                              ▼                   ▼
                          Published            Rejected
                              │
                              ▼
                         Students Access
```

---

## 🧑‍🎓 User Roles

### Student

Students can:

* Search past papers
* Filter available papers
* Preview papers
* Download papers according to their account type
* Use available AI-powered learning features

### Contributor

Contributors can:

* Upload past papers
* Manage their contributions
* Edit submitted papers
* Track their uploaded resources
* Help expand the academic resource collection

### Super Admin

Administrators can:

* Review user accounts
* Approve or reject accounts
* Review uploaded papers
* Publish or reject papers
* Manage account types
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
│ OAuth • Email • Groq API    │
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

### External Services

* ☁️ Cloudinary — paper/image storage
* 🔑 Google OAuth
* 🔑 GitHub OAuth
* 🤖 Groq API — AI functionality
* 📩 SMTP — email communication

---
## 🤖 AI Implementation

One of the major challenges during development was integrating AI with the paper-question workflow.

The initial approach involved sending paper images directly to an LLM. However, the available API setup did not support the required workflow as expected.

After researching alternative approaches, the project was integrated with the **Groq API** and a suitable model.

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
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── Backend/
│   ├── Controller/
│   ├── Models/
│   ├── Routes/
│   ├── Middleware/
│   ├── Utils/
│   ├── Templates/
│   ├── server.js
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

Create a `.env` file inside the backend directory.

Example:

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_email
SMTP_PASSWORD=your_email_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

GROQ_API_KEY=your_groq_api_key
```

**Do not use the values above as real credentials.**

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

The initial AI approach did not work as expected with the available API setup. Exploring alternatives and integrating Groq provided practical experience with external AI APIs.

### 2. Production Deployment

The transition from localhost to production revealed configuration and connectivity issues that were not obvious during local development.

### 3. Application Architecture

As features increased, authentication, account types, roles, paper review, premium access, and AI functionality required careful separation of responsibilities.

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
