# 🎬 VideoTube — Frontend

A modern, responsive video-sharing web application built with **React**, **Vite**, and **Tailwind CSS**, inspired by YouTube.

### 🔗 Quick Links
- **Live Demo:** [https://videotube-frontend-self.vercel.app](https://videotube-frontend-self.vercel.app)
- **Backend Repository:** [videotube-backend](https://github.com/noman-001/videotube-backend)

---

## ✨ Features
- **Authentication:** User registration (with avatar & cover image upload), login, logout, and persistent sessions.
- **Protected Routes:** Secure routing for authenticated user actions and pages.
- **Video Browsing & Playback:** Clean dark-themed feed and video viewing experience.
- **Responsive Design:** Styled with Tailwind CSS for both desktop and mobile viewports.
- **API Integration:** Configured with Axios to communicate with the deployed Node.js/Express REST API.

---

## 🛠️ Tech Stack
- **Framework:** React (with Vite)
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Deployment:** Vercel

---

## 🚀 Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/noman-001/videotube-frontend.git
   cd videotube-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory and add your backend API base URL:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api/v1
   ```
   *(For production on Vercel, set `VITE_API_BASE_URL` to your deployed Render backend URL.)*

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

---

## 📌 Note on Cold Starts
The backend is hosted on Render's free tier, so the very first API request after a period of inactivity may take ~30–50 seconds to wake up.

---

## 👤 Author
- **Mohd Noman** — [@noman-001](https://github.com/noman-001)


