# Portfolio Backend API Contracts

## Overview
This document outlines the API contracts for Mareddy Madhav's portfolio backend, detailing the transition from mock data to a fully functional backend system.

## Current Mock Data Structure
The frontend currently uses mock data from `/app/frontend/src/components/mock.js` containing:
- Personal information
- Education details
- Work experience
- Projects
- Skills
- Certifications
- Achievements

## Backend Implementation Plan

### 1. Database Models (MongoDB)

#### Portfolio Model
```javascript
{
  _id: ObjectId,
  personal: {
    name: String,
    title: String,
    email: String,
    phone: String,
    location: String,
    linkedin: String,
    github: String,
    bio: String
  },
  education: [{
    institution: String,
    degree: String,
    location: String,
    duration: String,
    cgpa: String (optional),
    percentage: String (optional),
    coursework: [String] (optional)
  }],
  experience: [{
    company: String,
    position: String,
    duration: String,
    location: String,
    responsibilities: [String],
    technologies: [String]
  }],
  projects: [{
    title: String,
    description: String,
    technologies: [String],
    features: [String],
    demoLink: String,
    githubLink: String
  }],
  skills: {
    languages: [String],
    frameworks: [String],
    databases: [String],
    tools: [String],
    concepts: [String]
  },
  certifications: [{
    title: String,
    issuer: String,
    description: String,
    credentialLink: String
  }],
  achievements: [{
    title: String,
    description: String
  }],
  createdAt: Date,
  updatedAt: Date
}
```

#### Contact Message Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  subject: String (required),
  message: String (required),
  status: String (default: 'unread'), // 'unread', 'read', 'replied'
  createdAt: Date,
  updatedAt: Date
}
```

### 2. API Endpoints

#### Portfolio Data Endpoints
- `GET /api/portfolio` - Get complete portfolio data
- `PUT /api/portfolio` - Update portfolio data (admin only, future feature)

#### Contact Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact messages (admin only, future feature)

### 3. API Contracts

#### GET /api/portfolio
**Response:**
```json
{
  "success": true,
  "data": {
    "personal": { ... },
    "education": [ ... ],
    "experience": [ ... ],
    "projects": [ ... ],
    "skills": { ... },
    "certifications": [ ... ],
    "achievements": [ ... ]
  }
}
```

#### POST /api/contact
**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Job Opportunity",
  "message": "Hi Madhav, I'd like to discuss..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully!",
  "data": {
    "id": "message_id",
    "status": "received"
  }
}
```

### 4. Frontend Integration Changes

#### Files to Modify:
1. `/app/frontend/src/components/Portfolio.js` - Replace mock data with API call
2. `/app/frontend/src/components/Contact.js` - Replace mock form submission with real API call
3. Remove dependency on `/app/frontend/src/components/mock.js` (keep for reference)

#### API Integration:
- Use existing REACT_APP_BACKEND_URL environment variable
- Add error handling for API failures
- Add loading states for better UX
- Maintain existing UI functionality

### 5. Backend Implementation Steps

1. **Database Setup**
   - Create Portfolio and ContactMessage models
   - Seed initial portfolio data from mock.js

2. **API Development**
   - Implement portfolio GET endpoint
   - Implement contact POST endpoint
   - Add proper error handling and validation

3. **Frontend Integration**
   - Update Portfolio component to fetch from API
   - Update Contact component to submit to API
   - Add proper loading and error states

### 6. Error Handling

#### Backend Error Responses:
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

#### Frontend Error Handling:
- Display user-friendly error messages
- Fallback to cached data when possible
- Retry mechanism for network errors

## Migration Strategy

1. Keep mock.js as backup during development
2. Implement backend with same data structure
3. Update frontend to use APIs
4. Test all functionality
5. Remove mock dependencies

This contract ensures seamless transition from mock data to fully functional backend while maintaining all existing frontend functionality.