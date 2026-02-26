<<<<<<< HEAD
# BrainShare Backend - Knowledge Sharing Platform

This is the backend service for the BrainShare platform, built with Node.js and Express.

## 1. Approach
- **Architecture**: RESTful API built with Express.js and MySQL.
- **ORM**: Sequelize for database modeling and migrations.
- **Authentication**: JWT-based stateless authentication with bcrypt for password hashing.
- **AI Integration**: Structured endpoints that simulate AI logic (summarization, rewriting, tag suggestion), designed to be easily swappable with OpenAI/Claude SDKs.

## 2. AI Usage
- **Code Generation**: Used AI (Copilot/ChatGPT) to scaffold Sequelize models and Boilerplate Express routes.
- **Logic Design**: Leveraged AI to design the "AI Assist" prompt structures and mock responses.
- **Manual Review**: Manually implemented the Auth middleware and association logic to ensure strict RBAC (Role-Based Access Control) for editing/deleting articles.

## 3. Setup Instructions
- **Prerequisites**: Node.js, MySQL.
- **Database**: 
  - Create a database named `knowledge_platform`.
  - Update credentials in `.env`.
- **Steps**:
  ```bash
  cd backend
  npm install
  npm start
  ```
- **Environment Variables**:
  - `PORT`: 5000
  - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
  - `JWT_SECRET`
=======
# BrainShare-BackEnd
Backend for BrainShare
>>>>>>> d3d5d1d446dbd7029322071b2e024fd73c65c4d6
