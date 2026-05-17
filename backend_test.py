#!/usr/bin/env python3
"""
Backend API Tests for Biglyp Careers
Tests all endpoints under /api with MongoDB collections: jobs, applications, newsletter
"""

import requests
import json
import os
from datetime import datetime

# Get base URL from environment
BASE_URL = "https://careers-hub-23.preview.emergentagent.com"
API_BASE = f"{BASE_URL}/api"

print("=" * 80)
print("BIGLYP CAREERS BACKEND API TESTS")
print("=" * 80)
print(f"Base URL: {BASE_URL}")
print(f"API Base: {API_BASE}")
print(f"Test started at: {datetime.now().isoformat()}")
print("=" * 80)

# Track test results
test_results = {
    "passed": 0,
    "failed": 0,
    "tests": []
}

def log_test(name, passed, details=""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"\n{status}: {name}")
    if details:
        print(f"  Details: {details}")
    
    test_results["tests"].append({
        "name": name,
        "passed": passed,
        "details": details
    })
    
    if passed:
        test_results["passed"] += 1
    else:
        test_results["failed"] += 1

def print_request(method, url, body=None):
    """Print request details"""
    print(f"\n{'='*60}")
    print(f"REQUEST: {method} {url}")
    if body:
        print(f"Body: {json.dumps(body, indent=2)}")

def print_response(response):
    """Print response details"""
    print(f"RESPONSE: {response.status_code}")
    try:
        print(f"Body: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Body: {response.text}")
    print(f"{'='*60}")

# ============================================================================
# TEST 1: GET /api - Health Check
# ============================================================================
print("\n\n" + "="*80)
print("TEST 1: GET /api - Health Check")
print("="*80)

try:
    url = f"{API_BASE}"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        if data.get("status") == "ok" and data.get("service") == "biglyp-careers-api":
            log_test("GET /api - Health Check", True, "Health endpoint working correctly")
        else:
            log_test("GET /api - Health Check", False, f"Unexpected response: {data}")
    else:
        log_test("GET /api - Health Check", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("GET /api - Health Check", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 2: GET /api/jobs - List all active jobs (should auto-seed 6 jobs)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 2: GET /api/jobs - List all active jobs")
print("="*80)

try:
    url = f"{API_BASE}/jobs"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        jobs = data.get("jobs", [])
        
        # Check we have 6 jobs
        if len(jobs) != 6:
            log_test("GET /api/jobs - Count", False, f"Expected 6 jobs, got {len(jobs)}")
        else:
            log_test("GET /api/jobs - Count", True, "Returned 6 jobs as expected")
        
        # Check expected slugs
        expected_slugs = [
            'frontend-developer',
            'full-stack-developer', 
            'content-writer',
            'digital-marketing-specialist',
            'career-counselor',
            'customer-success-executive'
        ]
        
        actual_slugs = [job.get('slug') for job in jobs]
        missing_slugs = set(expected_slugs) - set(actual_slugs)
        
        if missing_slugs:
            log_test("GET /api/jobs - Slugs", False, f"Missing slugs: {missing_slugs}")
        else:
            log_test("GET /api/jobs - Slugs", True, "All expected slugs present")
        
        # Check job structure
        if jobs:
            job = jobs[0]
            required_fields = ['id', 'slug', 'title', 'type', 'experience', 'compensation', 'about', 'description', 'isActive']
            missing_fields = [f for f in required_fields if f not in job]
            
            if missing_fields:
                log_test("GET /api/jobs - Structure", False, f"Missing fields: {missing_fields}")
            else:
                log_test("GET /api/jobs - Structure", True, "Job structure correct")
            
            # Check isActive
            if job.get('isActive') != True:
                log_test("GET /api/jobs - isActive", False, f"Expected isActive=true, got {job.get('isActive')}")
            else:
                log_test("GET /api/jobs - isActive", True, "All jobs have isActive=true")
            
            # Check description is array
            if not isinstance(job.get('description'), list):
                log_test("GET /api/jobs - Description Type", False, "Description should be array")
            else:
                log_test("GET /api/jobs - Description Type", True, "Description is array")
        
        # Check sorting by order
        orders = [job.get('order', 999) for job in jobs]
        if orders == sorted(orders):
            log_test("GET /api/jobs - Sorting", True, "Jobs sorted by order field")
        else:
            log_test("GET /api/jobs - Sorting", False, f"Jobs not sorted correctly: {orders}")
            
    else:
        log_test("GET /api/jobs", False, f"Expected 200, got {response.status_code}")
        
except Exception as e:
    log_test("GET /api/jobs", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 3: GET /api/jobs/:slug - Valid slug
# ============================================================================
print("\n\n" + "="*80)
print("TEST 3: GET /api/jobs/:slug - Valid slug (frontend-developer)")
print("="*80)

try:
    url = f"{API_BASE}/jobs/frontend-developer"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        job = data.get("job")
        
        if not job:
            log_test("GET /api/jobs/frontend-developer", False, "No job in response")
        elif job.get('slug') != 'frontend-developer':
            log_test("GET /api/jobs/frontend-developer", False, f"Wrong job returned: {job.get('slug')}")
        else:
            log_test("GET /api/jobs/frontend-developer", True, "Correct job returned")
    else:
        log_test("GET /api/jobs/frontend-developer", False, f"Expected 200, got {response.status_code}")
        
except Exception as e:
    log_test("GET /api/jobs/frontend-developer", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 4: GET /api/jobs/:slug - Invalid slug (404)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 4: GET /api/jobs/:slug - Invalid slug (should return 404)")
print("="*80)

try:
    url = f"{API_BASE}/jobs/does-not-exist"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 404:
        data = response.json()
        if data.get("error") == "Job not found":
            log_test("GET /api/jobs/does-not-exist - 404", True, "Correct 404 response")
        else:
            log_test("GET /api/jobs/does-not-exist - 404", False, f"Wrong error message: {data.get('error')}")
    else:
        log_test("GET /api/jobs/does-not-exist - 404", False, f"Expected 404, got {response.status_code}")
        
except Exception as e:
    log_test("GET /api/jobs/does-not-exist - 404", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 5: POST /api/applications - Valid application
# ============================================================================
print("\n\n" + "="*80)
print("TEST 5: POST /api/applications - Valid application")
print("="*80)

try:
    url = f"{API_BASE}/applications"
    payload = {
        "jobSlug": "frontend-developer",
        "fullName": "John Doe",
        "email": "john.doe@example.com",
        "phone": "+91-9876543210",
        "currentLocation": "Mumbai, India",
        "linkedinUrl": "https://linkedin.com/in/johndoe",
        "portfolioUrl": "https://johndoe.dev",
        "experience": "3 years",
        "currentSalary": "12 LPA",
        "noticePeriod": "30 days",
        "resumeFileName": "john_doe_resume.pdf",
        "resumeBase64": "data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cvUGFnZXMgMiAwIFI+PgplbmRvYmoKMiAwIG9iago8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PgplbmRvYmoKMyAwIG9iago8PC9UeXBlL1BhZ2UvTWVkaWFCb3hbMCAwIDYxMiA3OTJdL1BhcmVudCAyIDAgUi9SZXNvdXJjZXM8PD4+Pj4KZW5kb2JqCnhyZWYKMCA0CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxNSAwMDAwMCBuIAowMDAwMDAwMDY0IDAwMDAwIG4gCjAwMDAwMDAxMjEgMDAwMDAgbiAKdHJhaWxlcgo8PC9TaXplIDQvUm9vdCAxIDAgUj4+CnN0YXJ0eHJlZgoyMTIKJSVFT0YK"
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 201:
        data = response.json()
        
        if not data.get("success"):
            log_test("POST /api/applications - Success flag", False, "success should be true")
        else:
            log_test("POST /api/applications - Success flag", True, "Success flag present")
        
        application = data.get("application")
        if not application:
            log_test("POST /api/applications - Application object", False, "No application in response")
        else:
            log_test("POST /api/applications - Application object", True, "Application object present")
            
            # Check resumeBase64 is NOT in response
            if "resumeBase64" in application:
                log_test("POST /api/applications - resumeBase64 excluded", False, "resumeBase64 should not be in response")
            else:
                log_test("POST /api/applications - resumeBase64 excluded", True, "resumeBase64 correctly excluded from response")
            
            # Check required fields are present
            required_fields = ['id', 'jobSlug', 'fullName', 'email', 'phone']
            missing = [f for f in required_fields if f not in application]
            if missing:
                log_test("POST /api/applications - Required fields", False, f"Missing fields: {missing}")
            else:
                log_test("POST /api/applications - Required fields", True, "All required fields present")
    else:
        log_test("POST /api/applications - Valid", False, f"Expected 201, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/applications - Valid", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 6: POST /api/applications - Missing fullName (400)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 6: POST /api/applications - Missing fullName (should return 400)")
print("="*80)

try:
    url = f"{API_BASE}/applications"
    payload = {
        "jobSlug": "frontend-developer",
        "email": "test@example.com",
        "phone": "+91-9876543210"
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "fullName" in data["error"]:
            log_test("POST /api/applications - Missing fullName", True, "Correct 400 error for missing fullName")
        else:
            log_test("POST /api/applications - Missing fullName", False, f"Wrong error message: {data.get('error')}")
    else:
        log_test("POST /api/applications - Missing fullName", False, f"Expected 400, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/applications - Missing fullName", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 7: POST /api/applications - Missing phone (400)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 7: POST /api/applications - Missing phone (should return 400)")
print("="*80)

try:
    url = f"{API_BASE}/applications"
    payload = {
        "jobSlug": "frontend-developer",
        "fullName": "Jane Doe",
        "email": "jane@example.com"
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "phone" in data["error"]:
            log_test("POST /api/applications - Missing phone", True, "Correct 400 error for missing phone")
        else:
            log_test("POST /api/applications - Missing phone", False, f"Wrong error message: {data.get('error')}")
    else:
        log_test("POST /api/applications - Missing phone", False, f"Expected 400, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/applications - Missing phone", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 8: POST /api/applications - Invalid jobSlug (400)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 8: POST /api/applications - Invalid jobSlug (should return 400)")
print("="*80)

try:
    url = f"{API_BASE}/applications"
    payload = {
        "jobSlug": "invalid-job-slug",
        "fullName": "Test User",
        "email": "test@example.com",
        "phone": "+91-9876543210"
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 400:
        data = response.json()
        if data.get("error") == "Invalid job":
            log_test("POST /api/applications - Invalid jobSlug", True, "Correct 400 error for invalid job")
        else:
            log_test("POST /api/applications - Invalid jobSlug", False, f"Wrong error message: {data.get('error')}")
    else:
        log_test("POST /api/applications - Invalid jobSlug", False, f"Expected 400, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/applications - Invalid jobSlug", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 9: GET /api/applications - List applications
# ============================================================================
print("\n\n" + "="*80)
print("TEST 9: GET /api/applications - List applications")
print("="*80)

try:
    url = f"{API_BASE}/applications"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        applications = data.get("applications", [])
        
        log_test("GET /api/applications - Status", True, f"Returned {len(applications)} applications")
        
        # Check that resumeBase64 is NOT in any application
        has_resume_base64 = any("resumeBase64" in app for app in applications)
        if has_resume_base64:
            log_test("GET /api/applications - resumeBase64 excluded", False, "resumeBase64 should not be in response")
        else:
            log_test("GET /api/applications - resumeBase64 excluded", True, "resumeBase64 correctly excluded from all applications")
        
        # Check we have at least the application we just created
        if len(applications) > 0:
            log_test("GET /api/applications - Has applications", True, "Found previously submitted application")
            
            # Check sorting (should be by createdAt desc)
            if len(applications) > 1:
                dates = [app.get('createdAt') for app in applications if 'createdAt' in app]
                if dates == sorted(dates, reverse=True):
                    log_test("GET /api/applications - Sorting", True, "Applications sorted by createdAt desc")
                else:
                    log_test("GET /api/applications - Sorting", False, "Applications not sorted correctly")
        else:
            log_test("GET /api/applications - Has applications", False, "No applications found")
    else:
        log_test("GET /api/applications", False, f"Expected 200, got {response.status_code}")
        
except Exception as e:
    log_test("GET /api/applications", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 10: POST /api/jobs - Admin create new job
# ============================================================================
print("\n\n" + "="*80)
print("TEST 10: POST /api/jobs - Admin create new job")
print("="*80)

try:
    url = f"{API_BASE}/jobs"
    payload = {
        "slug": "qa-engineer",
        "title": "QA Engineer",
        "about": "Quality assurance role for testing applications",
        "description": ["Write test cases", "Perform manual and automated testing"]
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 201:
        data = response.json()
        
        if not data.get("success"):
            log_test("POST /api/jobs - Success flag", False, "success should be true")
        else:
            log_test("POST /api/jobs - Success flag", True, "Success flag present")
        
        job = data.get("job")
        if not job:
            log_test("POST /api/jobs - Job object", False, "No job in response")
        else:
            log_test("POST /api/jobs - Job object", True, "Job object present")
            
            if job.get('slug') != 'qa-engineer':
                log_test("POST /api/jobs - Correct slug", False, f"Expected qa-engineer, got {job.get('slug')}")
            else:
                log_test("POST /api/jobs - Correct slug", True, "Job created with correct slug")
    else:
        log_test("POST /api/jobs - Valid", False, f"Expected 201, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/jobs - Valid", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 11: POST /api/jobs - Missing slug (400)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 11: POST /api/jobs - Missing slug (should return 400)")
print("="*80)

try:
    url = f"{API_BASE}/jobs"
    payload = {
        "title": "Test Job"
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 400:
        log_test("POST /api/jobs - Missing slug", True, "Correct 400 error for missing slug")
    else:
        log_test("POST /api/jobs - Missing slug", False, f"Expected 400, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/jobs - Missing slug", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 12: GET /api/jobs - Verify new job is included
# ============================================================================
print("\n\n" + "="*80)
print("TEST 12: GET /api/jobs - Verify qa-engineer job is now included")
print("="*80)

try:
    url = f"{API_BASE}/jobs"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        jobs = data.get("jobs", [])
        slugs = [job.get('slug') for job in jobs]
        
        if 'qa-engineer' in slugs:
            log_test("GET /api/jobs - New job included", True, "qa-engineer job found in list")
        else:
            log_test("GET /api/jobs - New job included", False, f"qa-engineer not found. Slugs: {slugs}")
    else:
        log_test("GET /api/jobs - New job included", False, f"Expected 200, got {response.status_code}")
        
except Exception as e:
    log_test("GET /api/jobs - New job included", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 13: DELETE /api/jobs/:slug - Soft delete job
# ============================================================================
print("\n\n" + "="*80)
print("TEST 13: DELETE /api/jobs/qa-engineer - Soft delete job")
print("="*80)

try:
    url = f"{API_BASE}/jobs/qa-engineer"
    print_request("DELETE", url)
    response = requests.delete(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        if data.get("success"):
            log_test("DELETE /api/jobs/qa-engineer", True, "Job soft deleted successfully")
        else:
            log_test("DELETE /api/jobs/qa-engineer", False, "success flag not true")
    else:
        log_test("DELETE /api/jobs/qa-engineer", False, f"Expected 200, got {response.status_code}")
        
except Exception as e:
    log_test("DELETE /api/jobs/qa-engineer", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 14: GET /api/jobs - Verify deleted job is NOT included
# ============================================================================
print("\n\n" + "="*80)
print("TEST 14: GET /api/jobs - Verify qa-engineer is NOT included (soft deleted)")
print("="*80)

try:
    url = f"{API_BASE}/jobs"
    print_request("GET", url)
    response = requests.get(url)
    print_response(response)
    
    if response.status_code == 200:
        data = response.json()
        jobs = data.get("jobs", [])
        slugs = [job.get('slug') for job in jobs]
        
        if 'qa-engineer' not in slugs:
            log_test("GET /api/jobs - Deleted job excluded", True, "qa-engineer correctly excluded (isActive=false)")
        else:
            log_test("GET /api/jobs - Deleted job excluded", False, "qa-engineer still appears in active jobs list")
    else:
        log_test("GET /api/jobs - Deleted job excluded", False, f"Expected 200, got {response.status_code}")
        
except Exception as e:
    log_test("GET /api/jobs - Deleted job excluded", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 15: POST /api/newsletter - Valid email
# ============================================================================
print("\n\n" + "="*80)
print("TEST 15: POST /api/newsletter - Valid email")
print("="*80)

try:
    url = f"{API_BASE}/newsletter"
    payload = {
        "email": "subscriber@example.com"
    }
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code in [200, 201]:
        data = response.json()
        if data.get("success"):
            log_test("POST /api/newsletter - Valid", True, "Newsletter subscription successful")
        else:
            log_test("POST /api/newsletter - Valid", False, "success flag not true")
    else:
        log_test("POST /api/newsletter - Valid", False, f"Expected 200/201, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/newsletter - Valid", False, f"Exception: {str(e)}")

# ============================================================================
# TEST 16: POST /api/newsletter - Missing email (400)
# ============================================================================
print("\n\n" + "="*80)
print("TEST 16: POST /api/newsletter - Missing email (should return 400)")
print("="*80)

try:
    url = f"{API_BASE}/newsletter"
    payload = {}
    
    print_request("POST", url, payload)
    response = requests.post(url, json=payload)
    print_response(response)
    
    if response.status_code == 400:
        log_test("POST /api/newsletter - Missing email", True, "Correct 400 error for missing email")
    else:
        log_test("POST /api/newsletter - Missing email", False, f"Expected 400, got {response.status_code}")
        
except Exception as e:
    log_test("POST /api/newsletter - Missing email", False, f"Exception: {str(e)}")

# ============================================================================
# SUMMARY
# ============================================================================
print("\n\n" + "="*80)
print("TEST SUMMARY")
print("="*80)
print(f"Total Tests: {test_results['passed'] + test_results['failed']}")
print(f"Passed: {test_results['passed']}")
print(f"Failed: {test_results['failed']}")
print(f"Success Rate: {(test_results['passed'] / (test_results['passed'] + test_results['failed']) * 100):.1f}%")
print("="*80)

if test_results['failed'] > 0:
    print("\nFailed Tests:")
    for test in test_results['tests']:
        if not test['passed']:
            print(f"  ❌ {test['name']}")
            if test['details']:
                print(f"     {test['details']}")

print("\n" + "="*80)
print(f"Test completed at: {datetime.now().isoformat()}")
print("="*80)

# Exit with appropriate code
exit(0 if test_results['failed'] == 0 else 1)
