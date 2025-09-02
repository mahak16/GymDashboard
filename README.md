# 🏋️ GymDashboard

A **Gym Management Dashboard** built with **React.js** and **Google Sheets (via Google Apps Script)** for handling member records.  
This project allows gym admins to **add members, view records, and manage plans** in a simple, user-friendly interface.  

---

## 🚀 Features
- 📊 Dashboard view of gym members  
- 👤 Add new members via a form  
- 🔄 Data synced with **Google Sheets** in real time  
- 🗂️ Full members table view  
- 📱 Responsive design (works on all devices)  
- ⚡ Fast and lightweight (React + TailwindCSS)  

---

## 🛠️ Tech Stack
- **Frontend:** React.js, React Router, TailwindCSS  
- **Backend:** Google Apps Script (acting as an API)  
- **Database:** Google Sheets  

---

## 📂 Project Structure
gymdashboard/
│── public/
│── src/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── GymDashboard.jsx
│ │ ├── MemberList.jsx
│ │ ├── ScrollToTop.jsx
│ ├── pages/
│ │ ├── AddMemberForm.jsx
│ │ ├── FullMemberList.jsx
│ ├── App.jsx
│ ├── index.js
│── package.json
│── README.md


---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/gymdashboard.git
cd gymdashboard
npm install
npm run dev
