from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path

# Import services and models
from services.portfolio_service import PortfolioService
from services.contact_service import ContactService
from models.portfolio import ContactMessageCreate

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Initialize services
portfolio_service = PortfolioService(db)
contact_service = ContactService(db)

# Create the main app
app = FastAPI(title="Madhav's Portfolio API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Portfolio API is running!", "status": "healthy"}

# Portfolio endpoints
@api_router.get("/portfolio")
async def get_portfolio():
    """Get complete portfolio data"""
    try:
        portfolio = await portfolio_service.get_portfolio()
        if portfolio:
            return {
                "success": True,
                "data": portfolio.dict()
            }
        else:
            # If no portfolio found, seed initial data
            logger.info("No portfolio found, seeding initial data...")
            seeded = await portfolio_service.seed_initial_data()
            if seeded:
                portfolio = await portfolio_service.get_portfolio()
                if portfolio:
                    return {
                        "success": True,
                        "data": portfolio.dict()
                    }
            
            raise HTTPException(
                status_code=404, 
                detail="Portfolio data not found and could not be initialized"
            )
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_portfolio: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Contact endpoints
@api_router.post("/contact")
async def submit_contact_form(message_data: ContactMessageCreate):
    """Submit contact form"""
    try:
        # Validate input
        if not message_data.name.strip():
            raise HTTPException(status_code=400, detail="Name is required")
        if not message_data.email.strip():
            raise HTTPException(status_code=400, detail="Email is required")
        if not message_data.subject.strip():
            raise HTTPException(status_code=400, detail="Subject is required")
        if not message_data.message.strip():
            raise HTTPException(status_code=400, detail="Message is required")
        
        # Create contact message
        contact_message = await contact_service.create_contact_message(message_data)
        
        if contact_message:
            return {
                "success": True,
                "message": "Message sent successfully! I'll get back to you soon.",
                "data": {
                    "id": contact_message.id,
                    "status": "received"
                }
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to send message")
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in submit_contact_form: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Admin endpoints (for future use)
@api_router.get("/contact/messages")
async def get_contact_messages():
    """Get all contact messages (admin only - future feature)"""
    try:
        messages = await contact_service.get_all_messages()
        counts = await contact_service.get_message_count()
        
        return {
            "success": True,
            "data": {
                "messages": [msg.dict() for msg in messages],
                "counts": counts
            }
        }
        
    except Exception as e:
        logger.error(f"Error in get_contact_messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.get("/contact/stats")
async def get_contact_stats():
    """Get contact message statistics"""
    try:
        stats = await contact_service.get_message_count()
        return {
            "success": True,
            "data": stats
        }
        
    except Exception as e:
        logger.error(f"Error in get_contact_stats: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Include the router in the main app
app.include_router(api_router)

# Startup event to seed initial data
@app.on_event("startup")
async def startup_event():
    """Initialize database with portfolio data on startup"""
    try:
        logger.info("Starting up Portfolio API...")
        
        # Seed initial portfolio data if not exists
        await portfolio_service.seed_initial_data()
        
        logger.info("Portfolio API startup completed successfully")
        
    except Exception as e:
        logger.error(f"Error during startup: {str(e)}")

@app.on_event("shutdown")
async def shutdown_db_client():
    """Clean shutdown of database connection"""
    try:
        client.close()
        logger.info("Database connection closed successfully")
    except Exception as e:
        logger.error(f"Error during shutdown: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)