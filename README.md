# AEMRO - Tutoring Platform

> Developing Minds. Building Futures.

AEMRO is a tutoring platform connecting students with qualified tutors across Ethiopia.

## Features
- Find trusted tutors across all subjects
- Verified tutor profiles
- Online & in-person lessons
- Flexible scheduling
- Fast matching algorithm
- Affordable lessons

## Tech Stack

### Frontend
- Next.js 14 with React 18
- TypeScript
- Tailwind CSS
- Socket.io client (real-time features)

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL
- JWT Authentication
- Socket.io (messaging)

### Deployment
- Docker
- GitHub Actions CI/CD
- AWS (or similar cloud provider)

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/yaredugr-9786-17-cmyk/aemro.git
cd aemro

# Install dependencies
cd frontend && npm install
cd ../backend && npm install

# Setup environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start development servers
cd backend && npm run dev
cd ../frontend && npm run dev
```

## Project Structure

```
aemro/
├── frontend/          # Next.js frontend application
│   ├── app/
│   ├── components/
│   ├── styles/
│   └── public/
├── backend/           # Express backend API
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── middleware/
│   └── migrations/
└── docker-compose.yml
```

## License
MIT
