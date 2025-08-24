from models.portfolio import Portfolio, PersonalInfo, Education, Experience, Project, Skills, Certification, Achievement
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import Optional
import logging

logger = logging.getLogger(__name__)

class PortfolioService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.collection = db.portfolio

    async def get_portfolio(self) -> Optional[Portfolio]:
        """Get the portfolio data"""
        try:
            portfolio_doc = await self.collection.find_one({"active": True})
            if portfolio_doc:
                # Remove MongoDB _id field for Pydantic
                portfolio_doc.pop('_id', None)
                return Portfolio(**portfolio_doc)
            return None
        except Exception as e:
            logger.error(f"Error fetching portfolio: {str(e)}")
            return None

    async def create_or_update_portfolio(self, portfolio_data: dict) -> bool:
        """Create or update portfolio data"""
        try:
            # Check if portfolio exists
            existing = await self.collection.find_one({"active": True})
            
            if existing:
                # Update existing portfolio
                result = await self.collection.update_one(
                    {"active": True},
                    {"$set": {**portfolio_data, "active": True}}
                )
                return result.modified_count > 0
            else:
                # Create new portfolio
                portfolio_data["active"] = True
                result = await self.collection.insert_one(portfolio_data)
                return result.inserted_id is not None
                
        except Exception as e:
            logger.error(f"Error creating/updating portfolio: {str(e)}")
            return False

    async def seed_initial_data(self) -> bool:
        """Seed initial portfolio data"""
        try:
            # Check if data already exists
            existing = await self.collection.find_one({"active": True})
            if existing:
                logger.info("Portfolio data already exists")
                return True

            # Initial portfolio data based on resume
            initial_data = {
                "personal": {
                    "name": "Mareddy Madhav",
                    "title": "Software Engineering Student & Full-Stack Developer",
                    "email": "madhav.mareddy@gmail.com",
                    "phone": "+91 9876543210",
                    "location": "Chennai, India",
                    "linkedin": "https://linkedin.com/in/madhav-mareddy",
                    "github": "https://github.com/madhav-mareddy",
                    "bio": "Passionate software engineering student at VIT Chennai with hands-on experience in full-stack development, AI integration, and internship roles at VOLTA and BEL. Skilled in React.js, Node.js, and cutting-edge AI technologies."
                },
                "education": [
                    {
                        "id": 1,
                        "institution": "Vellore Institute of Technology",
                        "degree": "BTech in Electronics and Computer Engineering",
                        "location": "Chennai",
                        "duration": "2022 – 2026",
                        "cgpa": "7.99",
                        "coursework": ["Data Structures", "Algorithms", "OOPS", "Computer Networks", "Operating Systems", "DBMS"]
                    },
                    {
                        "id": 2,
                        "institution": "Pavithra Jr College",
                        "degree": "Board of Intermediate, MPC",
                        "location": "Machilipatnam, A.P.",
                        "duration": "2020 – 2022",
                        "percentage": "95%"
                    }
                ],
                "experience": [
                    {
                        "id": 1,
                        "company": "VOLTA",
                        "position": "Software Developer Intern",
                        "duration": "Recent",
                        "location": "Remote",
                        "responsibilities": [
                            "Developed an Interns Management System to streamline task management for interns",
                            "Built features for assigning, monitoring, and reviewing tasks with real-time status updates",
                            "Implemented role-based access and dashboards, improving transparency and reducing managerial overhead"
                        ],
                        "technologies": ["React.js", "Node.js", "MongoDB", "JavaScript"]
                    },
                    {
                        "id": 2,
                        "company": "Bharat Electronics Limited (BEL)",
                        "position": "BEL Intern, Product Assurance Department",
                        "duration": "Jun 2024 – Jul 2024",
                        "location": "Machilipatnam",
                        "responsibilities": [
                            "Worked on quality assurance processes for thermal imaging components used in defense technology",
                            "Analyzed night vision technology and its integration for various military applications"
                        ],
                        "technologies": ["Quality Assurance", "Defense Technology", "Thermal Imaging"]
                    }
                ],
                "projects": [
                    {
                        "id": 1,
                        "title": "Intern Management System (IMS)",
                        "description": "Built a responsive web-based intern tracker enabling managers to assign tasks and monitor progress with intuitive React.js frontend.",
                        "technologies": ["React.js", "HTML", "CSS", "JavaScript"],
                        "features": [
                            "Responsive web-based intern tracker",
                            "Task assignment and progress monitoring",
                            "Modular HTML components for maintainability",
                            "Task status visualization",
                            "Streamlined workflow management"
                        ],
                        "demoLink": "https://github.com/madhav-mareddy/ims-demo",
                        "githubLink": "https://github.com/madhav-mareddy/intern-management-system"
                    },
                    {
                        "id": 2,
                        "title": "AI-Powered Code Review Platform",
                        "description": "Built a full-stack AI-powered code review tool that generates contextual feedback on submitted code snippets using Google GenAI.",
                        "technologies": ["React", "Node.js", "Express", "Google GenAI API", "Axios", "PrismJS"],
                        "features": [
                            "Full-stack AI-powered code review tool",
                            "Contextual feedback generation",
                            "Google Generative AI integration",
                            "React (Vite) frontend with syntax highlighting",
                            "Markdown rendering support"
                        ],
                        "demoLink": "https://github.com/madhav-mareddy/ai-code-review-demo",
                        "githubLink": "https://github.com/madhav-mareddy/ai-code-review-platform"
                    },
                    {
                        "id": 3,
                        "title": "DSA Solver — Agentic AI",
                        "description": "Designed a multi-agent system to solve DSA problems autonomously with iterative self-debugging and refinement capabilities.",
                        "technologies": ["Python", "Microsoft AutoGen", "Multi-Agent AI System"],
                        "features": [
                            "Multi-agent system (generator, reviewer, executor)",
                            "Autonomous DSA problem solving",
                            "Iterative self-debugging and refinement",
                            "Efficient solution production",
                            "Algorithmic challenge demonstrations"
                        ],
                        "demoLink": "https://github.com/madhav-mareddy/dsa-solver-demo",
                        "githubLink": "https://github.com/madhav-mareddy/dsa-solver-agentic-ai"
                    }
                ],
                "skills": {
                    "languages": ["C++", "JavaScript", "SQL", "HTML", "CSS", "Python"],
                    "frameworks": ["ReactJS", "ExpressJS", "NodeJS", "Bootstrap"],
                    "databases": ["MongoDB"],
                    "tools": ["GitHub", "LaTeX", "Microsoft AutoGen", "Axios", "PrismJS"],
                    "concepts": ["Data Structures", "Algorithms", "OOPS", "Computer Networks", "Operating Systems", "DBMS"]
                },
                "certifications": [
                    {
                        "id": 1,
                        "title": "Deloitte – Data Analytics Job Simulation",
                        "issuer": "Deloitte",
                        "description": "Completed a job simulation as a Deloitte data analyst responsible for assessing data trends and suggesting improvements",
                        "credentialLink": "https://credentials.deloitte.com/madhav-data-analytics"
                    },
                    {
                        "id": 2,
                        "title": "Full Stack Web Development Bootcamp",
                        "issuer": "Udemy",
                        "description": "Comprehensive full-stack web development course covering modern frameworks and technologies",
                        "credentialLink": "https://udemy.com/certificate/madhav-fullstack"
                    },
                    {
                        "id": 3,
                        "title": "Spoken Tutorial Project",
                        "issuer": "IIT-Bombay",
                        "description": "Certification from prestigious IIT-Bombay spoken tutorial project",
                        "credentialLink": "https://spoken-tutorial.org/certificate/madhav"
                    }
                ],
                "achievements": [
                    {
                        "id": 1,
                        "title": "250+ LeetCode Problems Solved",
                        "description": "Solved over 250 coding problems on LeetCode and other competitive programming platforms"
                    },
                    {
                        "id": 2,
                        "title": "Tennis Tournament Achievement",
                        "description": "Represented VIT Chennai in SSN College inter-college tennis tournament, secured third place showcasing teamwork and competitive spirit"
                    }
                ],
                "active": True
            }

            result = await self.collection.insert_one(initial_data)
            if result.inserted_id:
                logger.info("Successfully seeded initial portfolio data")
                return True
            else:
                logger.error("Failed to seed initial portfolio data")
                return False

        except Exception as e:
            logger.error(f"Error seeding initial data: {str(e)}")
            return False