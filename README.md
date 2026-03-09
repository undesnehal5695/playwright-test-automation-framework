# playwright-test-automation-framework
Enterprise-grade Playwright automation framework using Page Object Model, data-driven testing and scalable test architecture.
The framework automates validation of tasks in a Kanban-style project board application including login functionality, Web Application boards, and Mobile Application boards. The automation suite validates that tasks appear in the correct columns such as To Do, In Progress, and Done.

Tech Stack:
Playwright
JavaScript
Node.js
Page Object Model (POM)
Data Driven Testing using JSON
Playwright Test Runner

Test Data: Stored in a JSON file: TestData.json

Test Scenarios Automated:
Login Validation
Verify the login page loads successfully
Login using valid credentials
Web Application Board
Verify Implement user authentication appears in To Do
Verify Fix navigation bug appears in To Do
Verify Design system updates appears in In Progress
Mobile Application Board
Verify Push notification system appears in To Do
Verify Offline mode appears in In Progress
Verify App icon design appears in Done

Installation:
Clone the repo: git clone https://github.com/yourusername/playwright-kanban-automation.git
Navigate to project folder: cd playwright-kanban-automation
Install dependencies: npm install
Install Playwright browsers: npx playwright install

Running Tests:
Run all tests: npx playwright install
Run tests in headed mode: npx playwright test --headed
Run a specific test: npx playwright test tests/projectBoard.spec.js

View Test Reports:
After test execution, open the Playwright HTML report:npx playwright show-report
