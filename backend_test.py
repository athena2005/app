#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Madhav's Portfolio
Tests all backend endpoints including portfolio, contact, and admin APIs
"""

import asyncio
import aiohttp
import json
import os
from datetime import datetime
from typing import Dict, Any, List

# Get backend URL from environment
BACKEND_URL = "https://dev-folio-28.preview.emergentagent.com/api"

class PortfolioAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.session = None
        self.test_results = []
        
    async def __aenter__(self):
        self.session = aiohttp.ClientSession()
        return self
        
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.session:
            await self.session.close()
    
    def log_test(self, test_name: str, status: str, details: str = "", response_data: Any = None):
        """Log test results"""
        result = {
            "test": test_name,
            "status": status,
            "details": details,
            "timestamp": datetime.now().isoformat(),
            "response_data": response_data
        }
        self.test_results.append(result)
        print(f"[{status}] {test_name}: {details}")
        
    async def test_health_check(self):
        """Test the root health check endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/") as response:
                if response.status == 200:
                    data = await response.json()
                    if data.get("message") == "Portfolio API is running!" and data.get("status") == "healthy":
                        self.log_test("Health Check", "PASS", "API is running and healthy", data)
                        return True
                    else:
                        self.log_test("Health Check", "FAIL", f"Unexpected response format: {data}", data)
                        return False
                else:
                    self.log_test("Health Check", "FAIL", f"HTTP {response.status}: {await response.text()}")
                    return False
        except Exception as e:
            self.log_test("Health Check", "ERROR", f"Exception: {str(e)}")
            return False
    
    async def test_portfolio_get(self):
        """Test GET /api/portfolio endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/portfolio") as response:
                if response.status == 200:
                    data = await response.json()
                    
                    # Verify response structure
                    if not data.get("success"):
                        self.log_test("Portfolio GET", "FAIL", "Response missing 'success' field", data)
                        return False
                    
                    portfolio_data = data.get("data")
                    if not portfolio_data:
                        self.log_test("Portfolio GET", "FAIL", "Response missing 'data' field", data)
                        return False
                    
                    # Verify all required sections exist
                    required_sections = ["personal", "education", "experience", "projects", "skills", "certifications", "achievements"]
                    missing_sections = []
                    
                    for section in required_sections:
                        if section not in portfolio_data:
                            missing_sections.append(section)
                    
                    if missing_sections:
                        self.log_test("Portfolio GET", "FAIL", f"Missing sections: {missing_sections}", data)
                        return False
                    
                    # Verify personal information for Mareddy Madhav
                    personal = portfolio_data.get("personal", {})
                    if personal.get("name") != "Mareddy Madhav":
                        self.log_test("Portfolio GET", "FAIL", f"Expected name 'Mareddy Madhav', got '{personal.get('name')}'", data)
                        return False
                    
                    # Verify education data
                    education = portfolio_data.get("education", [])
                    if not isinstance(education, list) or len(education) == 0:
                        self.log_test("Portfolio GET", "FAIL", "Education data is missing or empty", data)
                        return False
                    
                    # Check for VIT Chennai
                    vit_found = any("Vellore Institute of Technology" in edu.get("institution", "") for edu in education)
                    if not vit_found:
                        self.log_test("Portfolio GET", "FAIL", "VIT Chennai education not found", data)
                        return False
                    
                    # Verify experience data
                    experience = portfolio_data.get("experience", [])
                    if not isinstance(experience, list) or len(experience) == 0:
                        self.log_test("Portfolio GET", "FAIL", "Experience data is missing or empty", data)
                        return False
                    
                    # Check for VOLTA and BEL internships
                    companies = [exp.get("company", "") for exp in experience]
                    if "VOLTA" not in companies or "Bharat Electronics Limited (BEL)" not in companies:
                        self.log_test("Portfolio GET", "FAIL", f"Expected VOLTA and BEL internships, found: {companies}", data)
                        return False
                    
                    # Verify projects data
                    projects = portfolio_data.get("projects", [])
                    if not isinstance(projects, list) or len(projects) == 0:
                        self.log_test("Portfolio GET", "FAIL", "Projects data is missing or empty", data)
                        return False
                    
                    # Check for key projects
                    project_titles = [proj.get("title", "") for proj in projects]
                    expected_projects = ["Intern Management System (IMS)", "AI-Powered Code Review Platform", "DSA Solver — Agentic AI"]
                    missing_projects = [proj for proj in expected_projects if proj not in project_titles]
                    if missing_projects:
                        self.log_test("Portfolio GET", "FAIL", f"Missing projects: {missing_projects}", data)
                        return False
                    
                    # Verify skills data
                    skills = portfolio_data.get("skills", {})
                    required_skill_categories = ["languages", "frameworks", "databases", "tools", "concepts"]
                    missing_skill_categories = [cat for cat in required_skill_categories if cat not in skills]
                    if missing_skill_categories:
                        self.log_test("Portfolio GET", "FAIL", f"Missing skill categories: {missing_skill_categories}", data)
                        return False
                    
                    # Verify certifications
                    certifications = portfolio_data.get("certifications", [])
                    if not isinstance(certifications, list) or len(certifications) == 0:
                        self.log_test("Portfolio GET", "FAIL", "Certifications data is missing or empty", data)
                        return False
                    
                    # Verify achievements
                    achievements = portfolio_data.get("achievements", [])
                    if not isinstance(achievements, list) or len(achievements) == 0:
                        self.log_test("Portfolio GET", "FAIL", "Achievements data is missing or empty", data)
                        return False
                    
                    self.log_test("Portfolio GET", "PASS", f"All portfolio sections verified successfully. Found {len(projects)} projects, {len(experience)} experiences, {len(education)} education entries")
                    return True
                    
                else:
                    error_text = await response.text()
                    self.log_test("Portfolio GET", "FAIL", f"HTTP {response.status}: {error_text}")
                    return False
                    
        except Exception as e:
            self.log_test("Portfolio GET", "ERROR", f"Exception: {str(e)}")
            return False
    
    async def test_contact_post_valid(self):
        """Test POST /api/contact with valid data"""
        try:
            contact_data = {
                "name": "John Smith",
                "email": "john.smith@example.com",
                "subject": "Collaboration Opportunity",
                "message": "Hi Madhav, I'm interested in discussing a potential collaboration on a React project. Your portfolio looks impressive!"
            }
            
            async with self.session.post(
                f"{self.base_url}/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"}
            ) as response:
                if response.status == 200:
                    data = await response.json()
                    
                    # Verify response structure
                    if not data.get("success"):
                        self.log_test("Contact POST Valid", "FAIL", "Response missing 'success' field", data)
                        return False
                    
                    if not data.get("message"):
                        self.log_test("Contact POST Valid", "FAIL", "Response missing 'message' field", data)
                        return False
                    
                    response_data = data.get("data", {})
                    if not response_data.get("id") or response_data.get("status") != "received":
                        self.log_test("Contact POST Valid", "FAIL", "Invalid response data structure", data)
                        return False
                    
                    self.log_test("Contact POST Valid", "PASS", f"Contact message created successfully with ID: {response_data.get('id')}", data)
                    return True
                    
                else:
                    error_text = await response.text()
                    self.log_test("Contact POST Valid", "FAIL", f"HTTP {response.status}: {error_text}")
                    return False
                    
        except Exception as e:
            self.log_test("Contact POST Valid", "ERROR", f"Exception: {str(e)}")
            return False
    
    async def test_contact_post_validation(self):
        """Test POST /api/contact validation with missing fields"""
        validation_tests = [
            {"data": {"email": "test@example.com", "subject": "Test", "message": "Test"}, "missing": "name"},
            {"data": {"name": "Test User", "subject": "Test", "message": "Test"}, "missing": "email"},
            {"data": {"name": "Test User", "email": "test@example.com", "message": "Test"}, "missing": "subject"},
            {"data": {"name": "Test User", "email": "test@example.com", "subject": "Test"}, "missing": "message"},
            {"data": {"name": "", "email": "test@example.com", "subject": "Test", "message": "Test"}, "missing": "name (empty)"},
            {"data": {"name": "Test User", "email": "", "subject": "Test", "message": "Test"}, "missing": "email (empty)"},
        ]
        
        all_passed = True
        
        for test_case in validation_tests:
            try:
                async with self.session.post(
                    f"{self.base_url}/contact",
                    json=test_case["data"],
                    headers={"Content-Type": "application/json"}
                ) as response:
                    if response.status == 400:
                        data = await response.json()
                        self.log_test(f"Contact Validation ({test_case['missing']})", "PASS", f"Correctly rejected request missing {test_case['missing']}", data)
                    else:
                        error_text = await response.text()
                        self.log_test(f"Contact Validation ({test_case['missing']})", "FAIL", f"Expected 400, got {response.status}: {error_text}")
                        all_passed = False
                        
            except Exception as e:
                self.log_test(f"Contact Validation ({test_case['missing']})", "ERROR", f"Exception: {str(e)}")
                all_passed = False
        
        return all_passed
    
    async def test_contact_messages_admin(self):
        """Test GET /api/contact/messages (admin endpoint)"""
        try:
            async with self.session.get(f"{self.base_url}/contact/messages") as response:
                if response.status == 200:
                    data = await response.json()
                    
                    if not data.get("success"):
                        self.log_test("Contact Messages Admin", "FAIL", "Response missing 'success' field", data)
                        return False
                    
                    response_data = data.get("data", {})
                    if "messages" not in response_data or "counts" not in response_data:
                        self.log_test("Contact Messages Admin", "FAIL", "Response missing 'messages' or 'counts' field", data)
                        return False
                    
                    messages = response_data.get("messages", [])
                    counts = response_data.get("counts", {})
                    
                    # Verify counts structure
                    if not all(key in counts for key in ["total", "unread", "read"]):
                        self.log_test("Contact Messages Admin", "FAIL", "Counts missing required fields", data)
                        return False
                    
                    self.log_test("Contact Messages Admin", "PASS", f"Retrieved {len(messages)} messages, counts: {counts}", data)
                    return True
                    
                else:
                    error_text = await response.text()
                    self.log_test("Contact Messages Admin", "FAIL", f"HTTP {response.status}: {error_text}")
                    return False
                    
        except Exception as e:
            self.log_test("Contact Messages Admin", "ERROR", f"Exception: {str(e)}")
            return False
    
    async def test_contact_stats(self):
        """Test GET /api/contact/stats"""
        try:
            async with self.session.get(f"{self.base_url}/contact/stats") as response:
                if response.status == 200:
                    data = await response.json()
                    
                    if not data.get("success"):
                        self.log_test("Contact Stats", "FAIL", "Response missing 'success' field", data)
                        return False
                    
                    stats = data.get("data", {})
                    if not all(key in stats for key in ["total", "unread", "read"]):
                        self.log_test("Contact Stats", "FAIL", "Stats missing required fields", data)
                        return False
                    
                    # Verify stats are numbers
                    for key, value in stats.items():
                        if not isinstance(value, int) or value < 0:
                            self.log_test("Contact Stats", "FAIL", f"Invalid {key} value: {value}", data)
                            return False
                    
                    self.log_test("Contact Stats", "PASS", f"Stats retrieved successfully: {stats}", data)
                    return True
                    
                else:
                    error_text = await response.text()
                    self.log_test("Contact Stats", "FAIL", f"HTTP {response.status}: {error_text}")
                    return False
                    
        except Exception as e:
            self.log_test("Contact Stats", "ERROR", f"Exception: {str(e)}")
            return False
    
    async def test_cors_headers(self):
        """Test CORS headers are properly set"""
        try:
            async with self.session.options(f"{self.base_url}/portfolio") as response:
                headers = response.headers
                
                # Check for CORS headers
                cors_headers = {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "*",
                    "Access-Control-Allow-Headers": "*"
                }
                
                missing_headers = []
                for header, expected_value in cors_headers.items():
                    if header not in headers:
                        missing_headers.append(header)
                    elif expected_value != "*" and headers[header] != expected_value:
                        missing_headers.append(f"{header} (wrong value)")
                
                if missing_headers:
                    self.log_test("CORS Headers", "FAIL", f"Missing or incorrect CORS headers: {missing_headers}")
                    return False
                else:
                    self.log_test("CORS Headers", "PASS", "All CORS headers properly configured")
                    return True
                    
        except Exception as e:
            self.log_test("CORS Headers", "ERROR", f"Exception: {str(e)}")
            return False
    
    async def run_all_tests(self):
        """Run all backend API tests"""
        print(f"\n🚀 Starting Portfolio Backend API Tests")
        print(f"Backend URL: {self.base_url}")
        print("=" * 60)
        
        # Test sequence
        tests = [
            ("Health Check", self.test_health_check),
            ("Portfolio GET", self.test_portfolio_get),
            ("Contact POST Valid", self.test_contact_post_valid),
            ("Contact Validation", self.test_contact_post_validation),
            ("Contact Messages Admin", self.test_contact_messages_admin),
            ("Contact Stats", self.test_contact_stats),
            ("CORS Headers", self.test_cors_headers),
        ]
        
        passed = 0
        failed = 0
        errors = 0
        
        for test_name, test_func in tests:
            try:
                result = await test_func()
                if result:
                    passed += 1
                else:
                    failed += 1
            except Exception as e:
                print(f"[ERROR] {test_name}: Unexpected error - {str(e)}")
                errors += 1
        
        print("\n" + "=" * 60)
        print(f"📊 TEST SUMMARY")
        print(f"✅ Passed: {passed}")
        print(f"❌ Failed: {failed}")
        print(f"🔥 Errors: {errors}")
        print(f"📈 Success Rate: {(passed / (passed + failed + errors) * 100):.1f}%")
        
        # Return summary for test_result.md
        return {
            "total_tests": len(tests),
            "passed": passed,
            "failed": failed,
            "errors": errors,
            "success_rate": (passed / (passed + failed + errors) * 100) if (passed + failed + errors) > 0 else 0,
            "test_results": self.test_results
        }

async def main():
    """Main test execution function"""
    async with PortfolioAPITester() as tester:
        results = await tester.run_all_tests()
        
        # Save detailed results to file
        with open("/app/backend_test_results.json", "w") as f:
            json.dump(results, f, indent=2, default=str)
        
        print(f"\n📄 Detailed results saved to: /app/backend_test_results.json")
        return results

if __name__ == "__main__":
    asyncio.run(main())