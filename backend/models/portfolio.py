from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Personal Information Model
class PersonalInfo(BaseModel):
    name: str
    title: str
    email: str
    phone: str
    location: str
    linkedin: str
    github: str
    bio: str

# Education Model
class Education(BaseModel):
    id: int
    institution: str
    degree: str
    location: str
    duration: str
    cgpa: Optional[str] = None
    percentage: Optional[str] = None
    coursework: Optional[List[str]] = None

# Experience Model
class Experience(BaseModel):
    id: int
    company: str
    position: str
    duration: str
    location: str
    responsibilities: List[str]
    technologies: List[str]

# Project Model
class Project(BaseModel):
    id: int
    title: str
    description: str
    technologies: List[str]
    features: List[str]
    demoLink: str
    githubLink: str

# Skills Model
class Skills(BaseModel):
    languages: List[str]
    frameworks: List[str]
    databases: List[str]
    tools: List[str]
    concepts: List[str]

# Certification Model
class Certification(BaseModel):
    id: int
    title: str
    issuer: str
    description: str
    credentialLink: str

# Achievement Model
class Achievement(BaseModel):
    id: int
    title: str
    description: str

# Complete Portfolio Model
class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    personal: PersonalInfo
    education: List[Education]
    experience: List[Experience]
    projects: List[Project]
    skills: Skills
    certifications: List[Certification]
    achievements: List[Achievement]
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

# Contact Message Model
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    status: str = "unread"
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

# Contact Message Create (for API input)
class ContactMessageCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str