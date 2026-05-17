#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: |
  Build a Biglyp Careers page replicating attached UI designs.
  - Careers landing page with hero, "What makes Biglyp different" section, and job listings (6 roles)
  - Click on a job -> detailed application page with form
  - Reusable Job Card component
  - Responsive
  - Backend APIs: fetch jobs, fetch job by slug, submit applications, manage careers data
  - Store candidate applications in MongoDB
  - Built on Next.js + MongoDB (Cloudflare-compatible structurally)

backend:
  - task: "GET /api/jobs - list all active jobs with auto-seed of 6 default jobs"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Returns sorted active jobs. ensureSeed() inserts 6 jobs from /app/lib/jobsData.js if collection empty."
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. Returns 200 with 6 jobs (frontend-developer, full-stack-developer, content-writer, digital-marketing-specialist, career-counselor, customer-success-executive). All jobs have correct structure (id, slug, title, type, experience, compensation, about, description array, isActive=true). Jobs sorted by order field correctly."

  - task: "GET /api/jobs/:slug - fetch job details by slug"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Returns 404 for invalid slug; should return job for valid slug e.g. frontend-developer, full-stack-developer, content-writer, digital-marketing-specialist, career-counselor, customer-success-executive"
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. GET /api/jobs/frontend-developer returns 200 with correct job object. GET /api/jobs/does-not-exist returns 404 with error 'Job not found'."

  - task: "POST /api/applications - submit candidate application"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Validates jobSlug, fullName, email, phone. Stores in 'applications' collection with optional resumeBase64. Returns 400 for missing fields / invalid job; returns 201 with sanitized payload (no resumeBase64) on success."
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. Valid application returns 201 with success=true and application object. resumeBase64 correctly excluded from response. Missing fullName returns 400. Missing phone returns 400. Invalid jobSlug returns 400 with 'Invalid job' error. Minor: Response includes MongoDB _id field (doesn't affect functionality)."

  - task: "GET /api/applications - list applications (admin)"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Returns applications sorted by createdAt desc, excludes resumeBase64."
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. Returns 200 with applications array sorted by createdAt desc. resumeBase64 correctly excluded from all application records. Previously submitted application found in list."

  - task: "POST /api/jobs - admin create new job"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Creates a new job with slug + title required."
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. Valid payload returns 201 with success=true and job object. Missing slug returns 400 with 'slug and title required' error. Created job (qa-engineer) appears in subsequent GET /api/jobs requests."

  - task: "DELETE /api/jobs/:slug - soft delete (deactivate) job"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Sets isActive=false on the job."
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. DELETE /api/jobs/qa-engineer returns 200 with success=true. Soft-deleted job (isActive=false) correctly excluded from subsequent GET /api/jobs requests."

  - task: "POST /api/newsletter - subscribe email"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Stores email in 'newsletter' collection."
      - working: true
        agent: "testing"
        comment: "✅ PASSED all tests. Valid email returns 200 with success=true. Missing email returns 400 with 'email required' error."

frontend:
  - task: "Careers landing page UI"
    implemented: true
    working: "NA"
    file: "/app/app/page.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Hero + What makes Biglyp different (5 feature blocks) + Explore opportunities list using JobCard component."

  - task: "Job detail + application form page"
    implemented: true
    working: "NA"
    file: "/app/app/jobs/[slug]/page.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Two-column layout: left job info, right ApplicationForm with resume upload (base64, 5MB cap)."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 1
  run_ui: false

test_plan:
  current_focus:
    - "GET /api/jobs - list all active jobs with auto-seed of 6 default jobs"
    - "GET /api/jobs/:slug - fetch job details by slug"
    - "POST /api/applications - submit candidate application"
    - "GET /api/applications - list applications (admin)"
    - "POST /api/jobs - admin create new job"
    - "DELETE /api/jobs/:slug - soft delete (deactivate) job"
    - "POST /api/newsletter - subscribe email"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
  - agent: "main"
    message: |
      Implemented Biglyp Careers MVP on Next.js + MongoDB.
      Please test backend endpoints under /api:
        - GET /api/jobs (should return 6 seeded jobs)
        - GET /api/jobs/frontend-developer (200 with job)
        - GET /api/jobs/non-existent (404)
        - POST /api/applications with valid + invalid payloads
        - GET /api/applications
        - POST /api/jobs (admin create)
        - DELETE /api/jobs/:slug (soft delete)
        - POST /api/newsletter
      Base URL: use NEXT_PUBLIC_BASE_URL from /app/.env (already configured). All routes are /api prefixed.
  - agent: "testing"
    message: |
      ✅ BACKEND TESTING COMPLETE - ALL TESTS PASSED (28/28)
      
      Tested all 7 backend API endpoints with comprehensive test cases:
      1. GET /api - Health check ✅
      2. GET /api/jobs - List all active jobs with auto-seed ✅
      3. GET /api/jobs/:slug - Fetch job by slug (valid + 404) ✅
      4. POST /api/applications - Submit application (valid + validation) ✅
      5. GET /api/applications - List applications (admin) ✅
      6. POST /api/jobs - Admin create new job ✅
      7. DELETE /api/jobs/:slug - Soft delete job ✅
      8. POST /api/newsletter - Subscribe email ✅
      
      All endpoints working correctly:
      - Auto-seeding of 6 default jobs works
      - All CRUD operations functional
      - Validation working (400 errors for missing/invalid data)
      - resumeBase64 correctly excluded from responses
      - Soft delete (isActive=false) working properly
      - Error handling appropriate (404, 400 responses)
      
      Test file: /app/backend_test.py (can be re-run anytime)
