# Loop Technical Evaluation - Playwright Data-Driven Tests

## Objective
Create a Playwright-driven test suite that leverages data-driven techniques to minimize code duplication and improve scalability. By driving test scenarios from a JSON object, each test case dynamically adapts without repeating code.

## Technologies Used
* **JavaScript/TypeScript**
* **Playwright**

## Project Structure
* testData.json: Contains the data-driven test scenarios (navigation paths, tasks, columns, and tags).
* evaluation.spec.ts: The main Playwright test script that dynamically loops through the JSON data to execute tests.

## Setup and Installation
1. Clone this repository to your local machine.
2. Install the project dependencies: npm install
3. Install Playwright browsers: npx playwright install

## Running the Tests
To execute the test suite, run: npx playwright test

git add .
git commit -m "Add Playwright Assessment code and full README"
git push -u origin main -f
