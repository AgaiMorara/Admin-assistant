
# Stage 1: Setting up the Project

This tutorial will guide you through setting up a new Node.js project with TypeScript and Express. This will be the foundation for our webhook server.

## 1. Initializing the Project

First, we create a `package.json` file. This file holds important information about the project, such as its name, version, and the dependencies it needs to run.

```json
{
  "name": "admin-assistant",
  "version": "1.0.0",
  "description": "Admin assistant is an agent that can be used for customer support. Roles will include: 1.) Access to agreed upon information. 2.) Access to the constitution and its dictates 3.) Accounting and management of member contributions",
  "main": "src/app.ts",
  "scripts": {
    "dev": "nodemon --watch 'src/**/*.ts' --exec ts-node src/app.ts",
    "start": "ts-node src/app.ts",
    "build": "tsc"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^4.17.1"
  },
  "devDependencies": {
    "@types/express": "^4.17.13",
    "@types/node": "^16.11.7",
    "nodemon": "^2.0.15",
    "ts-node": "^10.9.2",
    "typescript": "^4.5.4"
  }
}
```

## 2. Configuring TypeScript

Next, we create a `tsconfig.json` file. This file tells the TypeScript compiler how to compile our `.ts` files into `.js` files that Node.js can understand.

```json
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

## 3. Installing Dependencies

Now that we have our configuration files set up, we can install the dependencies.

```bash
npm install
```

This command will download all the packages listed in our `package.json` file and put them in a `node_modules` folder.

## 4. Next Steps

Now that we have our project set up, we can move on to [Stage 2: Building a Basic Webhook Server](stage2.md).
