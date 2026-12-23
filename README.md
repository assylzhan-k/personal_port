# Personal Portfolio Management System

**Student:** Assylzhan Kishibayeva  
**Group:** SE-2512

## 1. Project Description

This project is a backend application developed using Node.js and Express.js. It allows users to manage personal professional profiles through HTTP endpoints.

The project demonstrates MVC architecture, modular routing, CRUD operations, middleware, and error handling.

## 2. Technologies

- Node.js
- Express.js
- JavaScript
- Postman

## 3. Project Structure

- `models/` — manages profile data.
- `controllers/` — processes requests and application logic.
- `routes/` — defines API endpoints using Express Router.
- `middleware/` — validates requests and handles errors.
- `app.js` — configures and starts the server.

## 4. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get profile by ID |
| POST | `/api/profiles` | Create a profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## 5. Implementation Steps

1. Initialized the Node.js project using `npm init -y`.
2. Installed Express.js.
3. Created the MVC folder structure.
4. Implemented the profile model using a JavaScript array.
5. Created controller functions for CRUD operations.
6. Configured modular routing using `express.Router()`.
7. Implemented validation middleware and error handling.
8. Tested the endpoints using Postman.

## 6. Postman Testing

Screenshots of the following tests:

- GET all profiles
<img width="569" height="696" alt="Screenshot 2026-12-23 at 22 50 33" src="https://github.com/user-attachments/assets/92c0f936-ea15-442b-b529-2ed2fa48f0ae" />

- GET profile by ID
<img width="569" height="696" alt="Screenshot 2026-12-23 at 22 51 33" src="https://github.com/user-attachments/assets/040d177a-9f31-4534-8739-0a7fff85a298" />

  
- POST create profile
<img width="569" height="696" alt="Screenshot 2026-12-23 at 22 52 05" src="https://github.com/user-attachments/assets/ce4cb832-c6a1-4f9c-beea-d21e186a1406" />

  
- PUT update profile
<img width="569" height="696" alt="Screenshot 2026-12-23 at 22 54 29" src="https://github.com/user-attachments/assets/07d4ca1b-a0d2-4c89-abd9-4dd3221378b5" />

  
- DELETE profile
<img width="569" height="696" alt="Screenshot 2026-12-23 at 22 54 46" src="https://github.com/user-attachments/assets/61ea0307-7cca-49ad-9610-e0261faedab4" />

  
- Validation error (400)
<img width="569" height="696" alt="Screenshot 2026-12-23 at 22 55 33" src="https://github.com/user-attachments/assets/ec8bf181-ce42-4529-9b58-66d5fdbf3b30" />
<img width="569" height="607" alt="Screenshot 2026-12-23 at 22 56 05" src="https://github.com/user-attachments/assets/2750b990-ad0a-417a-a81d-e839888189fa" />

  
- Not Found error (404)
<img width="569" height="607" alt="Screenshot 2026-12-23 at 22 55 51" src="https://github.com/user-attachments/assets/724f38f7-0b8a-4919-be1b-235b3372324d" />


## 7. Summary

This assignment helped me understand backend development using Node.js and Express.js. I learned how to organize an application using MVC architecture, implement CRUD operations, create modular routes, validate input data, handle errors, and test APIs using Postman.
