# Healthcare Support Web App

A full-stack healthcare support web application built with **Next.js, React, MongoDB, Mongoose, Zod, AI, and automated email notifications**.

The platform allows patients to request healthcare support, volunteers to register and offer help, and users to get instant answers to common questions through an AI-powered FAQ assistant. On successful submission, the app automatically sends an acknowledgment email to the user.

---

## Overview

The Healthcare Support Web App is built around three core workflows:

1. **Patient Support** — Patients can submit requests for healthcare-related assistance.
2. **Volunteer Support** — Volunteers can register and describe how they'd like to contribute.
3. **AI FAQ Assistant** — Users can ask common questions and receive AI-generated informational responses.

After a successful support submission, the application automatically sends an acknowledgment email confirming receipt of the request.

---

## Live Demo

**Live Application:** _[Add your Vercel deployment URL here]_

---

## Repository

**GitHub Repository:** [github.com/sonukumar501/Jarurat-Care-Internship](https://github.com/sonukumar501/Jarurat-Care-Internship)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js, React |
| Database | MongoDB, Mongoose |
| Validation | Zod |
| AI Integration | AI-powered FAQ assistant |
| Notifications | Automated email service |

---

## Features

### 🏥 Patient Support

Patients can submit a support request through the patient support form. The form collects:

- Full name
- Email
- Contact number
- Support requirement

Submitted data is validated with Zod before being stored in MongoDB.

**Existing patient handling**

The application checks whether a patient with the submitted email already exists in the database:

```
Existing Patient
      ↓
New Support Request
      ↓
Add Request to helpWith
      ↓
Save Existing Patient
```

If no matching record is found, a new patient document is created with the submitted request.

### 🤝 Volunteer Support

Volunteers can register and describe how they'd like to contribute. Submissions are validated and stored in MongoDB, following the same duplicate-check pattern as patient records.

### 🤖 AI FAQ Assistant

Users can ask common healthcare-related questions and receive instant, AI-generated informational responses — reducing the need to wait for manual support for routine queries.

### 📧 Automated Email Notifications

After a successful submission (patient or volunteer), the app automatically sends an acknowledgment email confirming that the request was received.

---

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- A MongoDB database (local or Atlas)
- Environment variables for your email provider and AI service (see below)

### Installation

```bash
git clone https://github.com/sonukumar501/Jarurat-Care-Internship.git
cd Jarurat-Care-Internship
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and add the required variables, for example:

```env
MONGODB_URI=your_mongodb_connection_string
EMAIL_SERVICE_API_KEY=your_email_provider_api_key
AI_API_KEY=your_ai_provider_api_key
```

> Update the variable names above to match what your codebase actually expects.

### Run Locally

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

---

## Project Structure

```
Jarurat-Care-Internship/
├── app/ or pages/        # Next.js routes and pages
├── components/           # Reusable React components
├── models/                # Mongoose schemas (Patient, Volunteer, etc.)
├── lib/                   # Utilities (DB connection, email, AI client)
├── public/                # Static assets
└── README.md
```

> Adjust this section to reflect your actual folder layout.

---

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## License

This project currently has no license specified. Add a `LICENSE` file if you'd like to make usage terms explicit.

---

## Author

**Sonu Kumar**
GitHub: [@sonukumar501](https://github.com/sonukumar501)
