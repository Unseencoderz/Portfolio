# Portfolio Backend API

Backend API for the portfolio contact form with email functionality using Node.js, Express, and Nodemailer.

## Features

- ✅ Contact form email sending
- ✅ Auto-reply to sender
- ✅ Email validation
- ✅ Rate limiting
- ✅ Security headers
- ✅ CORS configuration
- ✅ Error handling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the email credentials

3. Gmail App Password Setup:
   - Go to Google Account settings
   - Enable 2-factor authentication
   - Generate an App Password for 'Mail'
   - Use that 16-character password in EMAIL_PASS

## Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### POST `/api/send-email`
Send contact form email

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Hello from portfolio",
  "message": "Your message here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully!"
}
```

### GET `/api/health`
Check server health

**Response:**
```json
{
  "success": true,
  "message": "Server is running!",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Security Features

- Rate limiting (5 requests per 15 minutes)
- Input validation
- Security headers with Helmet
- CORS configuration
- Request size limits

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |
| `EMAIL_USER` | Gmail address | sahilgautam0097@gmail.com |
| `EMAIL_PASS` | Gmail App Password | - |

## Deployment

The API can be deployed to platforms like:
- Heroku
- Vercel
- Netlify Functions
- Railway
- DigitalOcean

Make sure to set the environment variables in your deployment platform.