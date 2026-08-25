# CodeFolio

A full-stack MERN portfolio builder where developers can register, build their profile, add projects and skills, choose a template, and share a public portfolio URL.

---

## Features

- User registration and login with JWT authentication
- Protected dashboard for managing portfolio content
- Profile editing (name, bio, location, social links, resume URL)
- Project management — add, edit, delete with image URL support
- Skills management — categorized by Frontend, Backend, Database, Tools, Other
- Two portfolio templates — Minimal Professional and Dark Developer
- Public portfolio URL — `/portfolio/:username` — no login required
- Dynamic SEO metadata using React Helmet Async
- Responsive design for desktop, tablet, and mobile
- Demo accounts for instant preview

---

## Tech Stack

**Frontend**
- React 18 + Vite
- React Router DOM v6
- Tailwind CSS
- Axios
- React Hook Form
- React Icons
- React Helmet Async

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv + cors

---

## Folder Structure

```
codefolio/
├── server/                  # Express backend
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── profileController.js
│   │   ├── projectController.js
│   │   ├── skillController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js          # JWT protect middleware
│   ├── models/
│   │   └── User.js          # Single User model with embedded skills/projects
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── seedData.js      # Demo data seed script
│   ├── .env                 # Environment variables (not committed)
│   ├── server.js            # App entry point
│   └── package.json
│
└── client/                  # React frontend
    ├── src/
    │   ├── components/
    │   │   ├── PrivateRoute.jsx
    │   │   └── portfolio/
    │   │       ├── ProjectCard.jsx
    │   │       └── SkillBadge.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── layouts/
    │   │   └── DashboardLayout.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── PortfolioPage.jsx
    │   │   ├── NotFoundPage.jsx
    │   │   └── dashboard/
    │   │       ├── OverviewPage.jsx
    │   │       ├── ProfilePage.jsx
    │   │       ├── ProjectsPage.jsx
    │   │       ├── SkillsPage.jsx
    │   │       ├── TemplatesPage.jsx
    │   │       └── PreviewPage.jsx
    │   ├── services/
    │   │   └── api.js        # Axios instance with JWT interceptor
    │   ├── templates/
    │   │   ├── MinimalTemplate.jsx
    │   │   ├── DarkTemplate.jsx
    │   │   └── templateMap.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Installation

### Prerequisites
- Node.js v18+
- MongoDB running locally (or a MongoDB Atlas connection string)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/codefolio.git
cd codefolio
```

### 2. Backend setup

```bash
cd server
npm install
```

### 3. Frontend setup

```bash
cd client
npm install
```

---

## Environment Variables

Create a `.env` file inside the `server/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/codefolio
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

> Never commit your `.env` file. It is already listed in `.gitignore`.

---

## Running the Application

**Backend** (runs on port 5000):
```bash
cd server
npm run dev
```

**Frontend** (runs on port 3000):
```bash
cd client
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Seed Demo Data

To create two demo portfolio accounts:

```bash
cd server
npm run seed
```

This is safe to run multiple times — it skips users that already exist.

**Demo accounts:**

| Username | Email | Password | Template | Portfolio URL |
|---|---|---|---|---|
| demo1 | demo1@codefolio.dev | demo123 | Minimal | /portfolio/demo1 |
| demo2 | demo2@codefolio.dev | demo123 | Dark | /portfolio/demo2 |

---

## API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and get JWT token |
| GET | `/api/auth/me` | JWT | Get current logged-in user |

### Profile
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/profile` | JWT | Get logged-in user's profile |
| PUT | `/api/profile` | JWT | Update profile fields |
| PUT | `/api/profile/template` | JWT | Update selected template |

### Projects
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/profile/projects` | JWT | Add a project |
| PUT | `/api/profile/projects/:id` | JWT | Update a project |
| DELETE | `/api/profile/projects/:id` | JWT | Delete a project |

### Skills
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/profile/skills` | JWT | Add a skill |
| DELETE | `/api/profile/skills/:id` | JWT | Delete a skill |

### Public Portfolio
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users/portfolio/:username` | Public | Get public portfolio by username |

---

## How Authentication Works

1. User registers → password is hashed with `bcryptjs` → user saved to MongoDB
2. On login, bcryptjs compares the plain password with the stored hash
3. If match, a JWT token is signed with `JWT_SECRET` and returned to the client
4. Frontend stores the token in `localStorage`
5. Every API request from Axios automatically attaches the token as `Authorization: Bearer <token>`
6. The `protect` middleware on the backend verifies the token on every protected route

---

## How Template Selection Works

1. The User model has a `templateId` field — either `"minimal"` or `"dark"`
2. In the dashboard Templates page, the user clicks Select on a template
3. Frontend calls `PUT /api/profile/template` with `{ templateId: "dark" }`
4. Backend saves the new `templateId` to MongoDB
5. `AuthContext` updates immediately so the dashboard reflects the change
6. The public portfolio reads `templateId` and renders the correct template using `templateMap`:

```js
const templateMap = {
  minimal: MinimalTemplate,
  dark: DarkTemplate,
};
const TemplateComponent = templateMap[user.templateId] || templateMap.minimal;
return <TemplateComponent user={user} />;
```

---

## How Public Portfolio URLs Work

Every user gets a unique public URL:
```
/portfolio/:username
```

Example: `/portfolio/masroor`

**Flow:**
1. Visitor opens `/portfolio/masroor` in their browser
2. React Router matches the route and renders `PortfolioPage`
3. `useParams()` extracts `username = "masroor"`
4. Frontend calls `GET /api/users/portfolio/masroor` — no login required
5. Express searches MongoDB: `User.findOne({ username: "masroor" })`
6. Returns the user document with password excluded
7. Frontend reads `user.templateId`, looks it up in `templateMap`, renders the correct template
8. If the username doesn't exist, the backend returns 404 and the frontend shows a 404 page

---

## How SEO Works

The public portfolio uses `react-helmet-async` to set dynamic `<head>` tags:

```jsx
<Helmet>
  <title>Masroor Ahmed | CodeFolio</title>
  <meta name="description" content="Full-stack developer..." />
  <meta property="og:title" content="Masroor Ahmed | CodeFolio" />
  <meta property="og:description" content="Full-stack developer..." />
  <meta property="og:image" content="https://...profile-image..." />
</Helmet>
```

- The `<title>` shows in the browser tab and Google search results
- `og:title` and `og:description` appear when the link is shared on LinkedIn or Twitter
- `og:image` shows the user's profile picture in link previews

---

## Future Improvements

- Cloudinary or AWS S3 image upload (replace URL fields)
- Nodemailer email delivery for the contact form
- More portfolio templates
- Drag and drop project reordering
- Custom domains for premium users
- Stripe subscription and premium plan
- Analytics dashboard (portfolio views, clicks)
- Live preview with split-screen editor
- Export portfolio as PDF

---

## License

MIT
#   C o d e f o l i o  
 