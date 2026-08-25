# CodeFolio — System Design

This document explains the architecture, design decisions, and data flows in CodeFolio.
It is intended to help you understand and explain the project in a developer interview.

---

## 1. Frontend Architecture (React + Vite)

```
client/src/
├── main.jsx          — App entry point. Mounts React into #root. Wraps app in HelmetProvider.
├── App.jsx           — Root component. Defines all React Router routes.
├── index.css         — Tailwind base styles + reusable component classes (.btn-primary, .card, .input)
│
├── context/
│   └── AuthContext.jsx   — Global auth state: user, login(), logout(), register()
│                           Uses React Context + useContext hook.
│                           Reads token from localStorage on page load to restore sessions.
│
├── services/
│   └── api.js            — Single Axios instance. Auto-attaches JWT from localStorage
│                           to every request using an interceptor.
│
├── components/
│   ├── PrivateRoute.jsx        — Redirects to /login if no user in AuthContext
│   ├── ProBadge.jsx            — ★ PRO badge shown when user.isPremium is true
│   └── portfolio/
│       ├── ContactForm.jsx     — Contact form embedded in both templates
│       ├── ProjectCard.jsx     — Reusable project display card
│       ├── SkillBadge.jsx      — Reusable skill tag/badge
│       └── PortfolioAvatar.jsx — Profile image with letter fallback on load error
│
├── layouts/
│   └── DashboardLayout.jsx — Sidebar + mobile hamburger nav. Wraps all dashboard pages.
│
├── pages/
│   ├── LoginPage.jsx         — Login form
│   ├── RegisterPage.jsx      — Register form
│   ├── PortfolioPage.jsx     — Public portfolio. Fetches user by username, renders template.
│   ├── NotFoundPage.jsx      — 404 page
│   └── dashboard/
│       ├── OverviewPage.jsx  — Dashboard home, stats, checklist
│       ├── ProfilePage.jsx   — Edit profile form
│       ├── ProjectsPage.jsx  — Add/edit/delete projects
│       ├── SkillsPage.jsx    — Add/delete skills
│       ├── TemplatesPage.jsx — Choose minimal or dark template
│       ├── PreviewPage.jsx   — Renders active template with real data inside a fake browser
│       └── SettingsPage.jsx  — Premium status, custom domain, account info
│
└── templates/
    ├── templateMap.js        — Maps "minimal" → MinimalTemplate, "dark" → DarkTemplate
    ├── MinimalTemplate.jsx   — Light, professional portfolio layout
    └── DarkTemplate.jsx      — Dark developer-aesthetic portfolio layout
```

**Key design choice:** No Redux. Auth state is simple enough for React Context.
All API state (projects, skills) is stored in the User document and synced to `AuthContext`
after every mutation. This avoids a separate state management library.

---

## 2. Backend Architecture (Node.js + Express)

```
server/
├── server.js         — Entry point. Connects DB, registers middleware, mounts routes.
├── config/
│   └── db.js         — Connects to MongoDB using MONGO_URI from .env
├── middleware/
│   └── auth.js       — protect() middleware: verifies JWT, attaches req.user
├── models/
│   └── User.js       — Single Mongoose model (see Data Model section)
├── controllers/
│   ├── authController.js     — register, login, getMe
│   ├── profileController.js  — getProfile, updateProfile
│   ├── projectController.js  — addProject, updateProject, deleteProject
│   ├── skillController.js    — addSkill, deleteSkill
│   ├── userController.js     — getPublicPortfolio
│   └── contactController.js  — sendContactMessage (Nodemailer)
└── routes/
    ├── authRoutes.js     — /api/auth/*
    ├── profileRoutes.js  — /api/profile/* (protected)
    ├── userRoutes.js     — /api/users/portfolio/:username (public)
    └── contactRoutes.js  — /api/contact/:username (public)
```

**Key design choice:** All profile data (skills, projects) is embedded in the User document
rather than separate collections. This is correct for this scale — a user's skills and projects
are always fetched together and never queried independently.

---

## 3. MongoDB Data Model

One collection: `users`

```js
User {
  // Auth
  username: String (unique, lowercase)
  email:    String (unique, lowercase)
  password: String (bcrypt hash — NEVER returned to frontend)

  // Profile
  name, bio, profileImage, location, github, linkedin, twitter, resumeUrl

  // Embedded arrays
  skills:   [{ name, category }]
  projects: [{ title, description, techStack[], githubUrl, liveUrl, imageUrl }]

  // Features
  templateId:   "minimal" | "dark"
  isPremium:    Boolean (default false)
  customDomain: String (simulated, no real DNS)

  timestamps: { createdAt, updatedAt }
}
```

Mongoose auto-generates `_id` for each embedded skill/project subdocument.
This lets us do `user.skills.id(skillId)` to find and delete specific items.

---

## 4. JWT Authentication Flow

```
1. User submits register/login form
2. Backend validates credentials
3. bcryptjs hashes password on register / compares on login
4. If valid → generateToken(user._id) creates a JWT signed with JWT_SECRET
5. Token is returned in the response body
6. Frontend (AuthContext) stores token in localStorage
7. Axios interceptor reads token from localStorage before every request
   and adds: Authorization: Bearer <token>
8. protect() middleware on the backend:
   a. Reads the Authorization header
   b. Calls jwt.verify(token, JWT_SECRET)
   c. Decodes { userId } from the token payload
   d. Fetches the user from MongoDB (.select('-password'))
   e. Attaches the user to req.user
   f. Calls next() — the route handler runs
9. If token is invalid/expired → 401 Unauthorized
```

**Why localStorage?** Simple and easy to understand for an MVP.
In production you would use httpOnly cookies to prevent XSS.

---

## 5. API Structure

All API routes start with `/api`.
Protected routes require the Authorization header.

```
Public:
  POST   /api/auth/register
  POST   /api/auth/login
  GET    /api/users/portfolio/:username   ← public portfolio data
  POST   /api/contact/:username           ← contact form submission

Protected (requires JWT):
  GET    /api/auth/me
  GET    /api/profile
  PUT    /api/profile
  PUT    /api/profile/template
  PUT    /api/profile/custom-domain
  POST   /api/profile/projects
  PUT    /api/profile/projects/:id
  DELETE /api/profile/projects/:id
  POST   /api/profile/skills
  DELETE /api/profile/skills/:id
```

---

## 6. Dashboard vs Public Portfolio Separation

```
Dashboard (/dashboard/*)
  → Requires JWT token
  → Reads data from AuthContext (already loaded on login)
  → Mutations call protected API endpoints
  → Changes update AuthContext so the UI reflects instantly

Public Portfolio (/portfolio/:username or /:username)
  → No login required
  → React Router extracts :username from the URL
  → Calls GET /api/users/portfolio/:username
  → Backend does User.findOne({ username }) — returns everything except password
  → Frontend renders the correct template based on user.templateId
```

---

## 7. Template Engine

```js
// templateMap.js
const templateMap = {
  minimal: MinimalTemplate,
  dark:    DarkTemplate,
};

// PortfolioPage.jsx / PreviewPage.jsx
const TemplateComponent = templateMap[user.templateId] || templateMap.minimal;
return <TemplateComponent user={user} />;
```

Both templates receive the same `user` prop. They render different layouts
but display the same data. The `dark` prop on `SkillBadge`, `ProjectCard`, 
`ContactForm`, and `PortfolioAvatar` flips their internal color scheme.

Template selection saves `templateId` to MongoDB via `PUT /api/profile/template`.
The public portfolio always reads the latest value from the database.

---

## 8. Public Portfolio Routing

Two URL patterns both serve the same component:

```
/portfolio/:username   → PortfolioPage (explicit route)
/:username             → PortfolioPage (vanity route — must be last in App.jsx)
```

React Router matches routes top-to-bottom. Specific routes like `/login`, `/register`,
`/dashboard`, `/portfolio` are defined first. Only single-segment paths that don't match
anything above fall through to `/:username`.

`useParams()` works identically for both patterns — it always returns `{ username }`.

Backend lookup:
```js
const user = await User.findOne({ username: req.params.username }).select('-password');
if (!user) return res.status(404).json({ message: 'Portfolio not found' });
```

---

## 9. SEO Implementation (React Helmet Async)

`HelmetProvider` wraps the entire app in `main.jsx`.
Any component can use `<Helmet>` to set page-level `<head>` tags.

On `PortfolioPage`:
```jsx
<Helmet>
  <title>Masroor Ahmed | CodeFolio</title>
  <meta name="description" content={user.bio.slice(0, 160)} />
  <meta property="og:title" content="Masroor Ahmed | CodeFolio" />
  <meta property="og:description" content={user.bio} />
  <meta property="og:image" content={user.profileImage} />
  <meta name="twitter:card" content="summary" />
</Helmet>
```

- `<title>` appears in the browser tab and Google search results
- `og:*` tags appear when the URL is shared on LinkedIn, WhatsApp, Facebook
- `twitter:*` tags appear when shared on Twitter/X

---

## 10. Contact Form + Nodemailer

```
Visitor fills out name, email, message on the public portfolio page
  ↓
POST /api/contact/:username  (no auth required)
  ↓
contactController:
  1. Validate name, email, message
  2. Find portfolio owner by username → get owner.email
     (owner email is NEVER sent to the frontend)
  3. Create Nodemailer transporter using EMAIL_USER + EMAIL_PASS from .env
  4. Send email TO owner.email, REPLY-TO visitor.email
  5. Return success message to visitor
```

If `EMAIL_USER`/`EMAIL_PASS` are not set in `.env`, the message is logged
to the server console and the frontend still receives a success response.
This allows the app to work in demo mode without email configured.

To enable email:
1. Create a Gmail App Password at https://myaccount.google.com/apppasswords
2. Set `EMAIL_USER` and `EMAIL_PASS` in `server/.env`

---

## 11. Pro Badge Logic

```js
// User model
isPremium: { type: Boolean, default: false }

// ProBadge.jsx — rendered conditionally
{user.isPremium && <ProBadge />}
```

`isPremium` is set manually in MongoDB for demo purposes.
No payment system is implemented in this MVP.
The badge appears in: nav bar of both templates, dashboard sidebar, SettingsPage.

To make a user premium (for demo/testing):
```
MongoDB Compass → codefolio → users → find user → set isPremium: true → save
```

---

## 12. Custom Domain (MVP / Simulated)

```js
// User model
customDomain: { type: String, default: '' }

// API endpoint
PUT /api/profile/custom-domain  →  saves { customDomain } to MongoDB
```

The user enters a domain like `www.mysite.com` in Settings.
It is stored in MongoDB and displayed back to the user.

**What would be needed in production:**
1. User points a CNAME record from their domain to the CodeFolio server
2. The server reads the `Host` header from incoming requests
3. Looks up which user has that `customDomain` value
4. Serves their portfolio

This DNS/server configuration is outside this MVP scope and is documented
as a future feature.

---

## 13. Live Preview

**Current implementation:** Save-then-preview.

The Profile page has a "Preview" button that links to `/dashboard/preview`.
The Preview page renders the active template using data from `AuthContext`.
After saving the profile form, clicking Preview shows the updated result.

**Why true live-typing preview was not implemented:**
A real-time split-screen preview (left = form, right = live template) would require:
- Lifting all form state up to a shared parent component
- Converting the dashboard from independent pages to a single split-layout view
- Rebuilding `ProfilePage`, `ProjectsPage`, and `SkillsPage` to accept shared state

This would be a significant architectural rewrite that risked breaking existing features
within the project deadline. The current save-then-preview approach is correct for this MVP.
