# Contact Manager Application

A MERN (MongoDB, Express, React, Node.js) stack application for managing contacts.

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

-   Node.js (v14+ recommended)
-   MongoDB (Running locally or a cloud URI)

### 📥 Installation

**1. Clone the repository** (if applicable) or navigate to the project root.

**2. Backend Setup**
Navigate to the `server` directory and install dependencies:
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/contact-app
NODE_ENV=development
```

**3. Frontend Setup**
Navigate to the `client` directory and install dependencies:
```bash
cd client
npm install
```

### ▶️ Running the Application

**Start the Backend Server:**
In the `server` directory:
```bash
npm run dev
```
Server will start on `http://localhost:5000`.

**Start the Frontend Client:**
In the `client` directory:
```bash
npm run dev
```
Client will start on `http://localhost:5173` (typically).

---

## 📂 Folder Structure

```
/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── api/            # API client functions
│   │   ├── components/     # UI components
│   │   │   ├── contact/    # Contact-specific components (List, Form, Row)
│   │   │   └── ui/         # Reusable UI atoms (Button, Input)
│   │   ├── hooks/          # Custom hooks (useContact)
│   │   └── pages/          # Page components (Home, ContactPage)
│   └── ...
│
└── server/                 # Backend (Node.js + Express)
    ├── config/             # DB and Env configuration
    ├── controllers/        # Route logic
    ├── models/             # Mongoose models
    ├── routes/             # API routes
    ├── validators/         # Request validation
    └── server.js           # Entry point
```

---

## 📡 API Documentation

Base URL: `http://localhost:5000`

### Contacts

#### Get All Contacts
-   **Endpoint:** `GET /contact`
-   **Query Query Parameters:**
    -   `sortBy`: Field to sort by (e.g., `name`, `email`, `createdAt`). Default: `createdAt`.
    -   `order`: Sort order (`asc` or `desc`). Default: `desc`.
-   **Response:** Array of contact objects.

#### Create Contact
-   **Endpoint:** `POST /contact`
-   **Body:**
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "message": "Optional message"
    }
    ```
-   **Response:** Created contact object.

#### Delete Contact
-   **Endpoint:** `DELETE /contact/:id`
-   **Response:**
    ```json
    {
      "message": "Contact deleted successfully"
    }
    ```

---

## 🎨 Frontend Features

-   **React Hook Form**: Efficient form handling and validation.
-   **Sorting**: Server-side sorting integrated into the UI.
-   **Component Architecture**: Clean separation of concerns (Container/Presenter pattern).
