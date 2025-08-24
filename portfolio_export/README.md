# Mareddy Madhav's Portfolio Website

A modern, full-stack portfolio website built with React.js, FastAPI, and MongoDB.

## 🌐 Live Website
**https://dev-folio-28.preview.emergentagent.com**

## 🚀 Features

- **Modern Design**: Professional lime-green theme with dark background
- **Full-Stack**: React.js frontend with FastAPI backend
- **Database Integration**: MongoDB for data storage
- **Contact Form**: Working contact form with database storage
- **Responsive**: Works on all devices
- **Performance Optimized**: Fast loading and smooth animations

## 📁 Project Structure

```
portfolio-app/
├── frontend/                 # React.js Application
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/          # Custom hooks
│   │   ├── lib/            # Utilities
│   │   ├── App.js          # Main App component
│   │   ├── App.css         # Global styles
│   │   └── index.js        # Entry point
│   ├── package.json        # Dependencies
│   └── tailwind.config.js  # Tailwind configuration
├── backend/                 # FastAPI Application
│   ├── models/             # Pydantic models
│   ├── services/           # Business logic
│   ├── server.py           # Main API server
│   └── requirements.txt    # Python dependencies
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 16+ 
- Python 3.8+
- MongoDB database

### Frontend Setup
```bash
cd frontend
npm install
# or
yarn install

# Start development server
npm start
# or  
yarn start
```

### Backend Setup
```bash
cd backend
pip install -r requirements.txt

# Start the API server
python server.py
```

### Environment Variables

Create these environment files:

**frontend/.env**
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

**backend/.env**
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_db
```

## 🎨 Design System

- **Primary Color**: Lime Green (#d9fb06)
- **Background**: Dark (#1a1c1b)
- **Cards**: Dark Gray (#302f2c)
- **Typography**: Inter font family
- **Design**: Pixel Pushers inspired monochrome theme

## 📊 Technical Stack

### Frontend
- React.js 19
- Tailwind CSS
- ShadCN UI Components
- Lucide React Icons
- Axios for API calls
- React Router

### Backend
- FastAPI
- MongoDB with Motor (async)
- Pydantic for data validation
- CORS middleware
- Automatic API documentation

## 🔧 API Endpoints

- `GET /api/portfolio` - Get portfolio data
- `POST /api/contact` - Submit contact form
- `GET /api/contact/messages` - Get contact messages (admin)
- `GET /api/contact/stats` - Get message statistics

## 🚀 Deployment

The application is containerized and can be deployed on any cloud platform:

- Frontend: React build served via nginx
- Backend: FastAPI with uvicorn
- Database: MongoDB Atlas or self-hosted

## 📝 Customization

To customize for your own portfolio:

1. Update personal information in `backend/services/portfolio_service.py`
2. Replace project details, experience, and education
3. Modify colors in `frontend/src/App.css` and `frontend/src/index.css`
4. Update contact information and social links

## 🎯 Performance

- Optimized bundle size
- Lazy loading components
- Efficient API calls
- Responsive images
- SEO optimized

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

**Mareddy Madhav**
- Email: madhav.mareddy@gmail.com
- LinkedIn: https://linkedin.com/in/madhav-mareddy
- GitHub: https://github.com/madhav-mareddy

Built with ❤️ using React.js and FastAPI