Admin assistant is an agent that can be used for customer support.
Roles will include:
1.) Access to agreed upon information.
2.) Access to the constitution and its dictates
3.) Accounting and management of member contributions

Admin assistant can be queried as a source of information, a reminder and a tracker of progress.

###Tech Stack
Supabase: - Will be the database for storing member information and contributions.
Frontend - Will use Whatsapp Api for engagement with members
Backend framework and languages - Will use Node.js and Express.js for server-side logic
Apis - Will use trello for the virtual phone, will integrate KCB buni api for notification collection.
webhooks - Will use webhooks for real-time updates and notifications.
This is how the ai model will be used..., {a group member(customer) makes a prompt through the whasapp api -> the  request is received through a webhook and fed to the ai agent for processing. The model will have access to tools for various functionality... the tools will include ** readily available documented constitution , terms and values of the group ** + a simple tool... the database where user contributions are stored., based upon the request it will know where to get the information and submit back to the whatsapp api}


### Prompting strategy:
if the agent is named fampower in chat:

@fampower, what is the trigger for fining any one?

@fampower, make a summary of the discussed notes on the previous meeting.

@fampower, who has not paid their dues this month?

@fampower, who has cleared their dues?

@fampower, who is notoriously late in paying their dues?

1. Payment Flow:
Member pays → Buni API → Webhook → Your System → Supabase
2. WhatsApp Query Flow:
WhatsApp Message → AI Agent → Query Functions → Supabase → Response
###Development stage1 : Preparation of the webhook to automate transactions, and persist them to database
🛠 Prerequisites
Before starting, make sure you have:

Node.js (v16 or higher) installed
Basic understanding of JavaScript/TypeScript
A code editor (VS Code recommended)
### Running:
# Create project directory
mkdir group-admin-agent
cd group-admin-agent

# Initialize npm project
npm init -y

# Install dependencies
npm install express
npm install -D typescript @types/node @types/express ts-node nodemon

# Create TypeScript config
npx tsc --init
