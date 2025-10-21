# 🛡️ VulnTrace

> Track, analyze, and remediate vulnerabilities smarter with AI-powered suggestions

VulnTrace is a modern, full-stack vulnerability tracking and management platform designed for cybersecurity students and security analysts. It combines intuitive CRUD operations with AI-powered remediation suggestions using Google's Gemini API.

## ✨ Features

- **🔐 Secure Authentication**: JWT-based authentication with NextAuth.js
- **📝 Vulnerability Management**: Complete CRUD operations for tracking security vulnerabilities
- **🤖 AI-Powered Remediation**: Generate intelligent remediation suggestions using Gemini AI
- **📊 Interactive Dashboard**: Real-time statistics and vulnerability analytics
- **🎨 Modern UI**: Responsive design with Tailwind CSS and Radix UI
- **🔍 Advanced Filtering**: Search and filter vulnerabilities by severity, status, and keywords
- **🛡️ Security First**: Input validation with Zod, password hashing with bcrypt, and secure session management

## 🚀 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend/Backend | Next.js 15 (TypeScript, App Router) | Unified fullstack framework |
| Database | MongoDB (Mongoose) | Document-oriented data storage |
| Authentication | NextAuth.js (JWT) | Secure login & session handling |
| UI/UX | Tailwind CSS + Radix UI | Responsive and accessible design |
| AI Integration | Gemini API (@google/generative-ai) | Generate remediation suggestions |
| Validation | Zod | Runtime input validation |
| Deployment | Vercel | Automatic CI/CD & hosting |

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- MongoDB database (local or Atlas)
- Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourprofile/vulntrace.git
   cd vulntrace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # MongoDB Connection String
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vulntrace?retryWrites=true&w=majority
   
   # NextAuth Configuration
   NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl-rand-base64-32
   NEXTAUTH_URL=http://localhost:3000
   
   # Gemini AI API Key
   GEMINI_API_KEY=your-gemini-api-key-here
   ```

4. **Generate NextAuth secret**
   ```bash
   # On Linux/Mac
   openssl rand -base64 32
   
   # On Windows (PowerShell)
   [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
   ```

5. **Get Gemini API Key**
   - Visit [Google AI Studio](https://aistudio.google.com/)
   - Sign in with your Google account
   - Navigate to "Get API Key"
   - Create a new API key
   - Copy and paste into `.env.local`

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
vulntrace/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/         # Authentication endpoints
│   │   │   ├── vulnerabilities/ # CRUD endpoints
│   │   │   └── ai/           # AI remediation endpoint
│   │   ├── auth/             # Auth pages (signin, signup)
│   │   ├── dashboard/        # Dashboard page
│   │   ├── vulnerabilities/  # Vulnerability pages
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/           # React components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── VulnerabilityCard.tsx
│   │   ├── VulnerabilityForm.tsx
│   │   └── SessionProvider.tsx
│   ├── lib/                  # Utility libraries
│   │   ├── mongodb.ts        # Database connection
│   │   ├── auth.ts           # Auth configuration
│   │   ├── ai.ts             # AI integration
│   │   └── validation.ts     # Zod schemas
│   └── models/               # Mongoose models
│       ├── User.ts
│       └── Vulnerability.ts
├── .env.local                # Environment variables
├── package.json
└── README.md
```

## 🗃️ Data Model

### User Entity
```typescript
{
  name: string,
  email: string (unique),
  password: string (hashed)
}
```

### Vulnerability Entity
```typescript
{
  userId: string,
  title: string,
  severity: "Low" | "Medium" | "High" | "Critical",
  status: "Open" | "In Progress" | "Resolved",
  affectedAsset?: string,
  description: string,
  mitigation?: string,
  dateFound: Date
}
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers (signin, signout, session)

### Vulnerabilities
- `GET /api/vulnerabilities` - List all user vulnerabilities
- `POST /api/vulnerabilities` - Create new vulnerability
- `GET /api/vulnerabilities/[id]` - Get single vulnerability
- `PUT /api/vulnerabilities/[id]` - Update vulnerability
- `DELETE /api/vulnerabilities/[id]` - Delete vulnerability

### AI Remediation
- `POST /api/ai/remediate` - Generate remediation suggestions
- `GET /api/ai/remediate` - Check AI service status

## 🎯 Usage Guide

1. **Sign Up**: Create an account with your email and password
2. **Log In**: Sign in to access your dashboard
3. **View Dashboard**: See statistics and recent vulnerabilities
4. **Add Vulnerability**: Click "+ New Vulnerability" to log a security issue
5. **Generate Remediation**: Use the AI button to get automated fix suggestions
6. **Track Progress**: Update vulnerability status as you work on fixes
7. **Filter & Search**: Use filters to find specific vulnerabilities

## 🔒 Security Features

- **Password Hashing**: Bcrypt with 12 salt rounds
- **JWT Sessions**: Secure token-based authentication
- **Input Validation**: Zod schemas on all API endpoints
- **XSS Protection**: Sanitized inputs and outputs
- **CSRF Protection**: Built-in NextAuth CSRF tokens
- **Authorization**: User-scoped data access
- **Environment Variables**: Sensitive data in `.env.local`

## 🚢 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourprofile/vulntrace.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables:
     - `MONGODB_URI`
     - `NEXTAUTH_SECRET`
     - `NEXTAUTH_URL` (your production URL)
     - `GEMINI_API_KEY`

3. **Deploy**
   - Vercel will automatically build and deploy
   - Access your app at `your-app.vercel.app`

## 📝 Development

### Run development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Start production server
```bash
npm start
```

### Lint code
```bash
npm run lint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Taseen Iqbal**

- GitHub: [@PaleDeath](https://github.com/PaleDeath)
- LinkedIn: [Taseen Iqbal](https://linkedin.com/in/taseeniqbal)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Google Gemini AI](https://ai.google.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database by [MongoDB](https://www.mongodb.com/)


