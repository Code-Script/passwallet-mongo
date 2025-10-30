# PassWallet - Password Manager

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

A secure and user-friendly password management application built with React, Vite, Node.js, Express, and MongoDB Atlas.

## 🚀 Features

- 🔐 Secure password storage
- 📱 Responsive design
- 🔄 Real-time updates
- 🎯 Easy-to-use interface
- 🌐 MongoDB Atlas integration
- ⚡ Powered by Vite for fast development

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB Atlas account

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- CSS3
- JavaScript (ES6+)

### Backend
- Node.js
- Express
- MongoDB Atlas
- dotenv

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd passwallet-mongo
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:

Create a `.env` file in the backend directory with:
```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=3000
```

## 🚀 Running the Application

1. Start the backend server:
```bash
cd backend
npm start
```

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## 📁 Project Structure

```
passwallet-mongo/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Manager.jsx
│   │   │   └── Navbar.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
└── backend/
    ├── server.js
    ├── .env
    └── package.json
```

## 🔀 API Endpoints

### Passwords

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /        | Fetch all passwords |
| POST   | /        | Save a new password |
| DELETE | /        | Delete a password |

## 🛡️ Security Features

- Password data encryption
- Secure MongoDB Atlas connection
- Error handling
- Input validation
- Rate limiting
- CORS protection

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- Devendra Kumar Sahu - Initial work

## 🙏 Acknowledgments

- MongoDB Atlas for database hosting
- React community for excellent documentation
- Vite for the amazing dev experience

---
Made with ❤️ using React, Vite, Node.js, and MongoDB Atlas