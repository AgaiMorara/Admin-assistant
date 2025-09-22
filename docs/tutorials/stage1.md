Stage 1: Building Your First Webhook Server
🎯 What You'll Learn
In this tutorial, you'll build a basic webhook server from scratch. By the end, you'll understand:

What webhooks are and how they work
How to create an Express server in TypeScript
How to handle incoming JSON data
Basic error handling and logging
How to test your webhook server

🧠 Key Concepts
What is a Webhook?
A webhook is like a doorbell for your application. When something happens in another system (like a payment being made), that system "rings your doorbell" by sending data to your server.
Real-world analogy:

🏠 Your server = Your house
🚪 Webhook endpoint = Your front door
🔔 Incoming data = Someone ringing the doorbell
👂 Your handler = You answering the door

Why Webhooks Matter

Real-time updates: Get notified instantly when events happen
Automation: Automatically process data without manual intervention
Integration: Connect different systems together seamlessly

🛠 Prerequisites
Before starting, make sure you have:

Node.js (v16 or higher) installed
Basic understanding of JavaScript/TypeScript
A code editor (VS Code recommended)
Terminal/Command Line access

📦 Setup
1. Initialize Your Project
bash# Create project directory
mkdir group-admin-agent
cd group-admin-agent

# Initialize npm project
npm init -y

# Install dependencies
npm install express
npm install -D typescript @types/node @types/express ts-node nodemon

# Create TypeScript config
npx tsc --init
2. Create Project Structure
bashmkdir -p src/routes docs/tutorials
touch src/app.ts src/routes/webhook.ts
3. Add Scripts to package.json
json{
  "scripts": {
    "dev": "nodemon --exec ts-node src/app.ts",
    "start": "ts-node src/app.ts",
    "build": "tsc"
  }
}
🚀 Building the Server
Step 1: Create the Basic Server (src/app.ts)
The main application file sets up our Express server and defines basic routes.
Key learning points:

express() creates our server application
express.json() middleware parses incoming JSON data
Route handlers respond to HTTP requests
Error handling catches and manages problems

Step 2: Create the Webhook Handler (src/routes/webhook.ts)
The webhook handler is responsible for processing incoming data.
Key learning points:

Separation of concerns (keeping webhook logic separate)
Data validation (checking if received data is valid)
Error handling (gracefully handling problems)
Logging (recording what happens for debugging)

🧪 Testing Your Server
Start the Server
bashnpm run dev
You should see:
🚀 Group Admin Agent - Stage 1 Started!
📍 Server running on: http://localhost:3000
Test 1: Check Server Status
Open your browser and visit: http://localhost:3000
You should see a JSON response showing the server is running.
Test 2: Test the Webhook with cURL
bash# Basic test
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello webhook!"}'

# Test with more complex data
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "amount": 1000,
    "phone": "254711000001",
    "timestamp": "2024-01-15T10:30:00Z"
  }'
Test 3: Test Error Handling
bash# Test with empty body
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{}'

# Test with invalid JSON
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d 'invalid json'
📊 Understanding the Response
When you send data to your webhook, you'll get a response like:
json{
  "status": "success",
  "message": "Webhook received and processed",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "processed": {
    "originalData": { /* your sent data */ },
    "analysis": {
      "dataType": "object",
      "hasKeys": 3,
      "keys": ["name", "amount", "phone"],
      "estimatedSize": 85,
      "containsStrings": true,
      "containsNumbers": true
    },
    "processedAt": "2024-01-15T10:30:00.000Z",
    "stage": "Stage 1 - Basic Processing"
  }
}
🔍 What's Happening Behind the Scenes
1. Request Arrives

External system sends POST request to /webhook
Express receives the request and parses JSON body

2. Validation

Check if request body exists and isn't empty
Validate data structure

3. Processing

Analyze the incoming data structure
Log important information for debugging

4. Response

Send back confirmation that webhook was received
Include analysis of the processed data

🐛 Common Issues and Solutions
Issue 1: "Cannot POST /webhook"
Problem: Route not properly defined or server not running
Solution:

Check server is running (npm run dev)
Verify route is defined in app.ts or routes file
Check for typos in URL

Issue 2: "SyntaxError: Unexpected token"
Problem: Invalid JSON in request body
Solution:

Ensure JSON is properly formatted
Use tools like JSONLint to validate JSON
Check Content-Type header is set to application/json

Issue 3: Server crashes with errors
Problem: Unhandled errors in code
Solution:

Check error handling middleware is in place
Look at console logs for specific error messages
Use try-catch blocks around risky operations

🎓 Learning Checkpoints
After completing Stage 1, you should be able to:
✅ Explain what a webhook is and give real-world examples
✅ Create a basic Express server that can receive POST requests
✅ Handle JSON data sent to your server
✅ Implement basic validation to check incoming data
✅ Add error handling to gracefully handle problems
✅ Test your webhook using cURL or other tools
✅ Read and understand server logs for debugging
🔄 Quick Review Quiz

What is a webhook?

A way for external systems to send data to your server in real-time


What does express.json() do?

Middleware that parses incoming JSON request bodies


Why do we validate incoming webhook data?

To ensure data is in the expected format and prevent errors


What HTTP status code indicates a successful webhook processing?

200 (OK) - which is the default for res.json()



🚀 Next Steps
Congratulations! You've built your first webhook server. Here's what you've accomplished:

✅ Created a working Express server
✅ Set up webhook endpoints that can receive data
✅ Added basic validation and error handling
✅ Learned how to test webhook functionality


