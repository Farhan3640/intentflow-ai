# IntentFlow AI 🚀
### AI-Powered Business Workflow Automation Platform

IntentFlow AI transforms natural-language business commands into structured, secure, and executable workflows using Generative AI.

Instead of manually navigating dashboards and databases, users can simply describe what they want to do. IntentFlow AI understands the request, generates a workflow preview, validates permissions, and executes the approved operation.

## ✨ Key Features

- **AI-Powered Command Understanding:** Converts natural-language instructions into structured intents using Google Gemini.
- **Workflow Preview:** Shows the steps before executing a workflow.
- **Order Management:** Retrieve and filter orders using natural-language commands.
- **Customer Management:** Retrieve customer records and filter by city.
- **Business Analytics:** View sales reports, revenue, order status, and city-wise performance.
- **Role-Based Access Control:** Admin, Manager, and Employee roles with permission enforcement.
- **Secure Authentication:** JWT-based authentication and password hashing.
- **Audit History:** Tracks successful, failed, and blocked workflow actions.
- **Responsive Dashboard:** Business analytics and workflow management across desktop and mobile.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | Google Gemini API |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| API Communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |

## 🏗️ Architecture

1. User enters a natural-language command.
2. Gemini AI identifies the intent and extracts parameters.
3. Backend validates the structured AI response.
4. Workflow preview displays the proposed steps.
5. Backend checks authentication and role permissions.
6. Approved workflows execute through predefined server-side operations.
7. Results and action history are returned to the frontend.

## 📁 Project Structure

```text
intentflow-ai/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Google Gemini API key
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Farhan3640/intentflow-ai.git
cd intentflow-ai
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own credentials.

Start the backend:

```bash
npm run dev
```

Backend health check:

`http://localhost:5000/api/health`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, normally:

`http://localhost:5173`

## 💬 Example AI Commands

| Natural Language Command | Expected Operation |
|---|---|
| Show me all pending orders from Mumbai | Retrieve filtered orders |
| Show me all customers from Mumbai | Retrieve customer records |
| Update order ORD101 to completed | Preview and authorize an order update |
| Generate business sales report | Generate sales analytics |

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects private API endpoints.
- Role-based permissions are enforced on the backend.
- Workflow inputs are validated before execution.
- Sensitive operations require confirmation and appropriate authorization.
- AI-generated responses are converted into validated structured intents rather than executed as arbitrary code.
- Action logs record successful, failed, and blocked operations.

**Never commit `.env` files, API keys, passwords, or database credentials.**

## 📊 Sample Business Analytics

The development dataset includes sample business records to demonstrate:

- Total orders and revenue
- Completed, pending, and failed orders
- City-wise sales performance
- Recent business activity

## 🚀 Future Enhancements

- More advanced workflow automation.
- Additional business integrations.
- Exportable analytics reports.
- Advanced workflow scheduling.
- More granular permission management.

## 👨‍💻 Author

**Farhan Khan**

Bachelor of Engineering – Information Technology  
Thakur College of Engineering and Technology

GitHub: [Farhan3640](https://github.com/Farhan3640)

---

*IntentFlow AI — Turning business intent into intelligent action.*
