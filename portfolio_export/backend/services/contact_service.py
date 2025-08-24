from models.portfolio import ContactMessage, ContactMessageCreate
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional
import logging

logger = logging.getLogger(__name__)

class ContactService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.collection = db.contact_messages

    async def create_contact_message(self, message_data: ContactMessageCreate) -> Optional[ContactMessage]:
        """Create a new contact message"""
        try:
            # Create contact message object
            contact_message = ContactMessage(**message_data.dict())
            
            # Insert into database
            result = await self.collection.insert_one(contact_message.dict())
            
            if result.inserted_id:
                logger.info(f"Contact message created successfully: {contact_message.id}")
                return contact_message
            else:
                logger.error("Failed to insert contact message")
                return None
                
        except Exception as e:
            logger.error(f"Error creating contact message: {str(e)}")
            return None

    async def get_all_messages(self) -> List[ContactMessage]:
        """Get all contact messages (for admin use)"""
        try:
            messages = []
            cursor = self.collection.find().sort("createdAt", -1)
            
            async for doc in cursor:
                doc.pop('_id', None)  # Remove MongoDB _id
                messages.append(ContactMessage(**doc))
                
            return messages
            
        except Exception as e:
            logger.error(f"Error fetching contact messages: {str(e)}")
            return []

    async def mark_as_read(self, message_id: str) -> bool:
        """Mark a contact message as read"""
        try:
            result = await self.collection.update_one(
                {"id": message_id},
                {"$set": {"status": "read"}}
            )
            return result.modified_count > 0
            
        except Exception as e:
            logger.error(f"Error marking message as read: {str(e)}")
            return False

    async def get_message_count(self) -> dict:
        """Get count of messages by status"""
        try:
            total = await self.collection.count_documents({})
            unread = await self.collection.count_documents({"status": "unread"})
            read = await self.collection.count_documents({"status": "read"})
            
            return {
                "total": total,
                "unread": unread,
                "read": read
            }
            
        except Exception as e:
            logger.error(f"Error getting message counts: {str(e)}")
            return {"total": 0, "unread": 0, "read": 0}