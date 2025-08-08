# 📝 Notes App – Full Stack Application

A modern full stack Notes Taking App with user authentication, note management (create, view, edit, delete), and responsive UI.

---

## 🔧 Tech Stack

### 🔹 Frontend
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand) for state management
- Axios for API requests

### 🔹 Backend
- [FastAPI](https://fastapi.tiangolo.com/)
- SQLite (for local development)
- JWT Authentication
- Pydantic + SQLAlchemy


## 📁 Project Structure
notes-app/
│

├── backend/ # FastAPI backend

│ ├── app/ # Main app modules (auth, database, routers)

│ ├── notes.db # SQLite database

│ └── requirements.txt # Python dependencies

│
└── frontend/ # Next.js frontend app

└── ... # Pages, components, styles, etc.



## 💻 Run Backend (FastAPI)

cd backend

python -m venv env

env\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload      

🔎 To test backend: Open Swagger UI → http://127.0.0.1:8000/docs



## 💻 Run Frontend (Next.js)

cd frontend

npm install

npm run dev

🌐 To test frontend: Open http://localhost:3000


## 🚀 Running the App Locally (Using Docker)

1. **Unzip** the folder you received (e.g., `notes-app.zip`).
2. Open a terminal or command prompt inside the project folder:
   ```bash
   cd notes-app
3. Run the app using Docker Compose:
   docker compose up
4. After a few seconds, open the app in your browser:

  🌐 Frontend: http://localhost:3000

  🔙 Backend API: http://localhost:8000/docs

  
## 🔐 Login Credentials (Default)
To log in and test the application, use:

- Username: irfan@gmail.com

- Password: 1234


## 🛑 Stopping the App
To stop the app and containers:
   CTRL + C  # Stop the server
   docker compose down  


## ✅ Features

🔐 JWT Auth – Register & Login

🧠 Protected Routes – Notes require authentication

✍️ CRUD Notes – Create, view, update, and delete notes

📱 Responsive UI – Fully mobile-friendly

⚡ Auto Token Storage – Using Zustand store



## 📁 API Endpoints (Backend)
POST /auth/register → Register

POST /auth/login → Login and receive JWT token

GET /notes/ → Get all notes (requires token)

POST /notes/ → Create a new note

PUT /notes/{note_id} → Update a note

DELETE /notes/{note_id} → Delete a note


##  Snapshots :

1) Log In
   <img width="1917" height="992" alt="image" src="https://github.com/user-attachments/assets/d0fe14ed-7dc3-41a2-8ecf-0d0aaae67d38" />

2) Sign Up
   <img width="1919" height="988" alt="image" src="https://github.com/user-attachments/assets/e7956f64-7452-470b-b04d-8ec9826960f5" />

3) Empty Dashboard
   <img width="1918" height="982" alt="image" src="https://github.com/user-attachments/assets/3a8d658f-1a8f-43fa-a269-fa593e21ede6" />

4) Create Note
   <img width="1919" height="988" alt="image" src="https://github.com/user-attachments/assets/174e45db-097d-4d7b-8734-3ac9c0e85f7c" />

5) Dashboard with Data
   <img width="1917" height="990" alt="image" src="https://github.com/user-attachments/assets/98a4f793-0b26-417e-ba2b-e56b1cff72fa" />

6) Edit Notes
   <img width="1919" height="987" alt="image" src="https://github.com/user-attachments/assets/5bed31f3-13f0-47e1-b7a2-8880199fd9e3" />

7) Delete Notes
   <img width="1919" height="979" alt="image" src="https://github.com/user-attachments/assets/61d63fbe-10e1-460c-8b47-625f7b0dcba3" />

---
