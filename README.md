# AuraTask - Premium Full-Stack Task Management Workspace

A production-style, scalable Task Management Workspace featuring a secure **Express.js REST API** backend and a high-performance **React + Vite** frontend. This project is built as a highly robust submission for a **Backend Developer Internship Assignment**, displaying modern design principles, strict Role-Based Access Control (RBAC), and robust security mechanisms.

---

## 🌟 Key Features

### 🔒 Robust Security & Authentication
* **JWT Authentication**: Secure token-based session management.
* **Password Hashing**: Cryptographically secure hashes generated using `bcryptjs` with auto-salted rounds.
* **Granular RBAC**: Role validation where `user` accounts manage only their own entries, while `admin` accounts can query, review, and delete all records in the workspace.
* **Input Validation**: Strict request sanitization and schema checks powered by `express-validator` to intercept malformed payloads before they reach MongoDB.

### 💼 High-Performance Backend
* **Modular MVC Architecture**: Dedicated controllers, models, routing sub-modules, custom middlewares, and data validators.
* **Central Error Handler**: Catch-all Express middleware mapping database CastErrors, Mongo duplicate key collisions, and validator triggers to clean HSL-formatted JSON payloads.
* **Async Wrapper Middleware**: Boilerplate-free route handlers removing the need for redundant `try-catch` structures.
* **Swagger Documentation Portal**: A fully interactive OpenAPI 3.0 specification portal served directly at `/api-docs`.

### 🎨 Stunning Premium Frontend
* **Vibrant HSL Aesthetics**: Modern dark theme with glowing neon blue and purple gradients.
* **Glassmorphism Design System**: Dynamic components styled using vanilla CSS with `backdrop-filter: blur(12px)` and hover micro-transitions.
* **Dynamic Metric Board**: Auto-calculated analytics widgets indicating total, pending, active, and completed task states.
* **Unified CRUD Panels**: Seamless creation and editing modes backed by fully integrated Axios service callers, dynamic filters, and query search bars.

---

## 📂 Repository Folder Structure

```text
d:\back intern\
├── backend\
│   ├── config\
│   │   └── db.js                 # MongoDB connection
│   ├── controllers\
│   │   ├── authController.js     # Register, Login, Profile controllers
│   │   └── taskController.js     # CRUD controllers (with RBAC rules)
│   ├── docs\
│   │   └── swagger.js            # Swagger specifications
│   ├── middleware\
│   │   ├── asyncHandler.js       # Central async wrapper
│   │   ├── authMiddleware.js     # JWT validation
│   │   ├── errorMiddleware.js    # Global error handler
│   │   └── roleMiddleware.js     # Role verification
│   ├── models\
│   │   ├── User.js               # User Schema with bcrypt hooks
│   │   └── Task.js               # Task Schema
│   ├── routes\
│   │   ├── authRoutes.js         # /api/auth routing
│   │   └── taskRoutes.js         # /api/tasks routing
│   ├── utils\
│   │   ├── errorResponse.js      # Custom HTTP status error extension
│   │   └── generateToken.js      # JWT signing utility
│   ├── validators\
│   │   ├── authValidator.js      # Authentication schema checkers
│   │   └── taskValidator.js      # Task body validators
│   ├── .env                      # Active environment values (ignored in git)
│   ├── .env.example              # Blueprint environment setup
│   ├── package.json              # Backend dependencies
│   ├── server.js                 # App entrypoint
│   └── Task_Manager_API...json   # Ready-to-import Postman Collection
│
└── frontend\
    ├── src\
    │   ├── components\
    │   │   ├── LoadingSpinner.jsx # Neon spinning loader
    │   │   ├── Navbar.jsx         # Header session navbar
    │   │   ├── ProtectedRoute.jsx # Route guarding shield
    │   │   └── TaskCard.jsx       # Elegant glassmorphism task card
    │   ├── context\
    │   │   └── AuthContext.jsx    # Session context hooks
    │   ├── pages\
    │   │   ├── Dashboard.jsx      # Metrics and task dashboard
    │   │   ├── Login.jsx          # Custom login page
    │   │   └── Register.jsx       # Custom register page
    │   ├── services\
    │   │   └── api.js             # Axios client with JWT headers
    │   ├── App.jsx                # Router config
    │   ├── index.css              # Cyber-dark custom styling
    │   └── main.jsx               # Bootstrap loader
    ├── index.html                 # Main markup with Outfit Google Font
    ├── package.json              # Frontend dependencies
    └── vite.config.js             # Vite configurations
```

---

## 🛠️ Step-by-Step Installation Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+ recommended) and [MongoDB](https://www.mongodb.com/) installed and running locally on your computer.

### Step 1: Clone or Open the Workspace
Ensure all files are placed in the `d:\back intern` directory.

### Step 2: Configure the Backend Environment
1. Navigate into the `backend` folder.
2. Create a file named `.env` based on the `.env.example` blueprint.
3. You can use the pre-configured values below:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=super_secret_session_token_key_1337_internship
JWT_EXPIRE=30d
```

### Step 3: Install Dependencies
Open two terminal windows to execute the installs, or run:

**Backend Setup:**
```bash
cd backend
npm install
```

**Frontend Setup:**
```bash
cd ../frontend
npm install
```

### Step 4: Run the Applications

**Start the Express Server (Dev Mode with Nodemon):**
```bash
cd backend
npm run dev
```
*The API server will launch at `http://localhost:5000`.*

**Start the React Client (Vite Dev Server):**
```bash
cd frontend
npm run dev
```
*The React application will compile and start at `http://localhost:5173`.*

---

## 📖 API Endpoint Reference & Swagger Docs

Once the backend is running, open your web browser and navigate to:
👉 **[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

This serves the interactive **Swagger Portal**, allowing you to execute API calls directly from your browser.

### Summary of Endpoint Routes

| Category | Endpoint | Method | Security | Payload Summary / Details |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `/api/auth/register` | `POST` | Public | `{ name, email, password, role }` |
| **Auth** | `/api/auth/login` | `POST` | Public | `{ email, password }` |
| **Auth** | `/api/auth/me` | `GET` | Private (JWT) | Loads current user profile |
| **Tasks** | `/api/tasks` | `GET` | Private (JWT) | Users: Loads own tasks. Admins: Loads all tasks. |
| **Tasks** | `/api/tasks` | `POST` | Private (JWT) | `{ title, description, status }` |
| **Tasks** | `/api/tasks/:id` | `GET` | Private (JWT) | Fetches a single task by ID |
| **Tasks** | `/api/tasks/:id` | `PUT` | Private (JWT) | `{ title, description, status }` (Owner only) |
| **Tasks** | `/api/tasks/:id` | `DELETE` | Private (JWT) | Removes task. (Owner or Admin only) |

---

## 🚀 Architectural Scalability Notes

A key requirement for senior engineering is building applications that can easily scale out as user traffic increases. Below is a detailed blueprint of how this system is primed for high-scale operations.

### 🌐 1. Microservices Readiness
Our Express.js server uses a modular folder structure that cleanly decouples authentication logic from the core task operations.
* **Transition Plan**: The `/api/auth` (User/Auth) and `/api/tasks` (Tasks CRUD) can be extracted into individual Microservices with separate codebases.
* **API Gateway**: A reverse-proxy gateway (like **Nginx**, **Kong**, or **AWS API Gateway**) can route client calls accordingly (`/api/auth/*` to Auth Service, `/api/tasks/*` to Tasks Service).
* **Communication**: Cross-service communications (e.g. validating user accounts when a task is created) can be handled asynchronously using event brokers like **Apache Kafka** or **RabbitMQ**, or synchronously through light-weight **gRPC** protocols.

### ⚡ 2. Redis Caching Strategy
Database reads (`GET /api/tasks`) are highly frequent but change less often. We can integrate a high-performance memory cache layer:
* **Route Caching**: When a user queries their tasks, query **Redis** first using `tasks:userId` as the key. If the key exists (Cache Hit), return it instantly (reducing DB load to 0).
* **Cache Miss**: If it's a Cache Miss, fetch the tasks from MongoDB, write them to Redis with a Time-To-Live (TTL) expiry (e.g. 300 seconds), and return the data.
* **Cache Invalidation**: On task creation (`POST`), modification (`PUT`), or deletion (`DELETE`), automatically invalidate/purge the corresponding Redis keys (`tasks:userId` and `tasks:all` for admin caches) to prevent stale data delivery.

### 🐳 3. Docker Deployment Blueprints
The codebase is structured to be containerized instantly, ensuring identical run conditions across environments. You can add a `Dockerfile` to both backend and frontend:

**Backend Dockerfile Blueprint:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

**Production Docker Compose orchestrating both services with a secure Mongo container:**
```yaml
version: '3.8'
services:
  database:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGO_URI=mongodb://database:27017/taskmanager
      - JWT_SECRET=production_secret_key
    depends_on:
      - database

volumes:
  mongo-data:
```

### 📊 4. Enterprise Logging & Monitoring
To trace production errors and monitor runtime health, standard `console.log` statements are replaced by structured frameworks:
* **Logging Framework**: Integrate **Winston** combined with **Morgan** for HTTP traffic logging. It formats logs in structured JSON containing timestamps, request routes, status codes, and exact error stack traces.
* **Log Transport**: Configure transport mechanisms to stream logs out to central storage hubs (such as the **ELK Stack: Elasticsearch, Logstash, Kibana** or **Datadog**).
* **Performance Monitoring**: Integrate **PM2** to manage Node processes (with clustering to leverage multi-core CPUs), and hook up **Prometheus** and **Grafana** to monitor system resource metrics (CPU load, RAM usage, event-loop lag, and DB response latencies).

---

## 📮 Postman Collection Instructions
We have pre-packaged a complete testing suite:
1. Locate the file **`Task_Manager_API.postman_collection.json`** inside the `backend` folder.
2. Open Postman, click **Import**, and drag-and-drop this JSON file.
3. Configure the variables:
   - `base_url`: `http://localhost:5000/api`
   - `token`: Paste the JWT string returned by `/api/auth/register` or `/api/auth/login`.
   - `task_id`: Paste a task's `_id` to test GET, PUT, or DELETE.

---

## 🖼️ Visual Experience Section
*(Screenshots showing the Premium AuraTask interface can be inserted here!)*
* **Theme**: Glassmorphism Midnight Obsidian
* **Accents**: Neon Cyan Gradient (`#00f2fe` ➔ `#9d4edd`)
* **Typography**: Outfit, modern layout with high letter-spacing.
