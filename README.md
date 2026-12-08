# YojanaSetu – Government Schemes Recommendation Portal

YojanaSetu is a full-stack web application designed to help users discover relevant Indian government schemes based on their personal profile, including age, income, and occupation.

The platform simplifies scheme discovery by providing eligibility-based recommendations, match scores, scheme benefits, required documents, and official website links. It also integrates Groq AI to generate contextual explanations for scheme recommendations.

---
<p align="center">
  <img src="screenshot/demo.gif" width="70%" alt="Demo of the app">
</p>

## Features

- Eligibility-Based Recommendations: Matches users with relevant government schemes using profile information.
- Smart Matching System: Calculates eligibility match scores based on user criteria.
- Scheme Details: Displays scheme descriptions, benefits, eligibility requirements, and required documents.
- AI-Powered Explanations: Uses Groq AI to generate contextual explanations for recommended schemes.
- Responsive Interface: Provides an accessible interface across different screen sizes.
- Official Resources: Provides links to official government scheme websites.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | Groq AI API |
| Routing | React Router |
| Deployment | Vercel, Render |
| Tools | Git, GitHub, Postman |

## Application Architecture

YojanaSetu follows a client-server architecture:

1. Frontend: Collects user information and displays scheme recommendations.
2. Backend: Handles API requests, eligibility processing, and AI integration.
3. Database: Stores government scheme information and application data.
4. AI Integration: Generates contextual explanations through the Groq API.

## How It Works

1. Users enter their profile information, such as age, income, and occupation.
2. The backend processes eligibility criteria.
3. The matching system identifies relevant government schemes.
4. Schemes are ranked according to eligibility match scores.
5. Users explore scheme benefits, required documents, and official links.
6. AI-generated explanations help users understand recommendations.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone YOUR_YOJANASETU_REPOSITORY_URL
cd YojanaSetu
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

Keep API keys and database credentials private. Never commit your `.env` file to GitHub.

### 5. Run the Application

Start the backend:

```bash
npm run dev
```

Start the frontend in its directory:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

Configure the required environment variables and production API URL in the respective deployment platforms.

## Project Objectives

- Make government scheme discovery easier.
- Simplify eligibility checking.
- Improve access to relevant government information.
- Demonstrate full-stack development and AI API integration.

## Future Enhancements

- User authentication and personalized dashboards.
- Advanced eligibility filtering.
- More government schemes and regularly verified scheme information.
- Multilingual support.
- Improved recommendation algorithms.

## Author

Nancy

GitHub: https://github.com/nancyrathi074

---

YojanaSetu – Making Government Schemes Easier to Discover.
