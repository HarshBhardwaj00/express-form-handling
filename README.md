# Express Form Handling & Routing

This project demonstrates core Express.js concepts using a simple contact form.

## Concepts Covered

- Application-level middleware using `express.urlencoded()` to parse POST request data
- Understanding how middleware executes before route handlers
- Top-down route execution and why route order matters in Express
- Proper use of HTTP methods:
  - `GET` for serving the form
  - `POST` for handling form submissions
- Understanding that calling `res.send()` ends the request–response cycle

## Routes

- `GET /` → Home page
- `GET /contact-us` → Displays the contact form
- `POST /contact-us` → Handles submitted form data

## Tech Stack

- Node.js
- Express.js

## Purpose

This project was built to gain a clear understanding of how Express processes requests internally, rather than focusing on UI or frontend design.
