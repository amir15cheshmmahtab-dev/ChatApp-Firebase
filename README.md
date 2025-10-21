
---

# ⚛️ React Firebase Chat App 💬

[![Build Status](https://img.shields.io/badge/Status-Complete-brightgreen)](https://github.com/your-username/your-repo-name)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/your-username/your-repo-name?style=social)](https://github.com/your-username/your-repo-name/stargazers)

---

## ✨ Project Overview

A simple, fast, and real-time chat application built using **React** and **Firebase**.  
This project demonstrates a complete setup for an authenticated chat experience, including Google sign-in, message persistence in Firestore, and a responsive UI.

### Key Features

- **Google Authentication:** Secure sign-in and sign-out functionality using **Firebase Authentication**.  
- **Real-time Messaging:** Messages are instantly sent and received across all connected clients using **Firestore's** real-time capabilities.  
- **Persistent Storage:** All chat messages are stored in a **Firestore** database.  
- **Avatar Integration:** Displays user avatars using the `photoURL` from the Google profile.  
- **Intuitive UI:** A clean, modern, and dark-themed chat interface with the sender's messages clearly marked on the right.  
- **Message Limiting:** Only the latest 25 messages are fetched and displayed to optimize performance.

---

## 🚀 Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **React** | Front-end UI library. |
| **Firebase** | Backend-as-a-Service (BaaS) providing authentication and database. |
| **Firestore** | Real-time NoSQL database for storing chat messages. |
| **Firebase Auth** | Handles user authentication via Google Sign-In. |
| **`react-firebase-hooks`** | Custom React Hooks to easily integrate Firebase into React components. |

---

## 🛠️ Installation and Setup

Follow these steps to get your local copy up and running.

### Prerequisites

You need to have **Node.js** installed on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```bash
```

### 2. Install dependencies

```bash
 npm install
# or
yarn install
```
### 3. Configure Firebase

You will need to set up a new project in the Firebase Console.
A. Enable Services

    Authentication: Go to the Authentication section and Enable Google Sign-In Provider.

    Firestore Database: Create a Firestore database.

B. Update Configuration

Your Firebase configuration is currently defined in src/firebase.js. You will need to keep this updated or move it to environment variables for production.

---

yarn install

### 3. Configure Firebase
```bash
 // src/firebase.js

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAGCwekRHWTMrBfNwX1U_BYdIV1sacyq8A", // ⚠️ REPLACE THIS
  authDomain: "chat-app-91da3.firebaseapp.com",      // ⚠️ REPLACE THIS
  projectId: "chat-app-91da3",                       // ⚠️ REPLACE THIS
  storageBucket: "chat-app-91da3.firebasestorage.app", // ⚠️ REPLACE THIS
  messagingSenderId: "1042177607994",                // ⚠️ REPLACE THIS
  appId: "1:1042177607994:web:a49dde46b2996df6a7e803" // ⚠️ REPLACE THIS
};
// ... rest of the file

```
### 4. Run the application
```bash
npm start
# or
yarn start

```

### 📄 File Structure Highlights

| File                            | Description                                                                                              |
| :------------------------------ | :------------------------------------------------------------------------------------------------------- |
| `src/App.js`                    | The main component managing **Sign-In/ChatRoom** view based on user authentication status.               |
| `src/firebase.js`               | Initializes the Firebase app and exports **`auth`**, **`firestore`**, and **`googleProvider`** services. |
| `src/Components/SignIn.js`      | Component for signing in using Google.                                                                   |
| `src/Components/SignOut.js`     | Component for signing out.                                                                               |
| `src/Components/ChatRoom.js`    | Contains the core logic for fetching, displaying, and sending messages.                                  |
| `src/Components/ChatMessage.js` | Component for rendering individual chat bubbles.                                                         |
| `src/App.css`                   | Styles for the overall layout, including the dark theme and chat formatting.                             |

---

###  Fork the Project :

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)
Open a Pull Request

---

### 📜 License

Distributed under the MIT License. See LICENSE for more information.

---

### 📞 Contact

Your Name - @YourTwitterHandle (optional) - your_email@example.com

---

Project Link: https://github.com/your-username/your-repo-name
