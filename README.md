# Product API Server

This is a lightweight Node.js application built with Express.js that provides CRUD (Create, Read, Update, Delete) APIs for managing a list of products.

## Project Overview

- **Technology Stack:** Node.js, Express.js
- **Testing:** The project uses Jest for the test runner and Supertest for HTTP request testing.

## Architecture

The application follows a simple three-tier architecture to separate concerns:

- **/src/routes:** Contains the API route definitions. It handles incoming requests and delegates logic to the service layer.
- **/src/services:** Contains the core business logic for all operations. It interacts with the data layer.
- **/src/data:** Contains the data access logic.

## Data Storage

This application uses an **in-memory data store**. The initial data is loaded from the JSON files in the `/data` directory when the server starts.

**Important:** Because the data is stored in-memory, any changes (new products, updates, deletions) are **temporary** and will be lost when the server restarts or, in a serverless environment like Vercel, when the instance becomes idle. For persistent data, a database is required.

## Deployment on Vercel

This project is configured for deployment on Vercel.

- A `vercel.json` file is included to define the build and routing rules.
- The entry point `index.js` is set up to export the Express `app` for Vercel's serverless environment.
- The `server.js` file is for local development only and is not used in the Vercel deployment.

To deploy, connect your Git repository to Vercel. It will automatically detect the configuration and deploy the application.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in local development mode using `node-dev` for auto-reloading.<br />
The server will be running at [http://localhost:3000](http://localhost:3000).

### `npm test`

Launches the test runner.

## API Endpoints

All endpoints are available under the `/products` base path.

| Method | Endpoint         | Description                   | Request Body (Example)                               |
|--------|------------------|-------------------------------|------------------------------------------------------|
| `GET`    | `/`              | Get all products.             | N/A                                                  |
| `GET`    | `/:id`           | Get a single product by ID.   | N/A                                                  |
| `POST`   | `/`              | Add a new product.            | `{"name": "New", "price": 10, "categoryId": 2}`      |
| `PUT`    | `/:id`           | Update an existing product.   | `{"price": 15}`                                      |
| `DELETE` | `/:id`           | Delete a product by ID.       | N/A                                                  |

## Development Workflow

Before making any changes to the application, this file should be consulted to understand the project structure and flow. After implementing and verifying changes, this document should be updated to reflect the new state of the application.