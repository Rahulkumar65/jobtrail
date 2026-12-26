# JobTrail

Job seekers lose track of where they applied and when to follow up. JobTrail records each application and highlights follow-ups that are due.

## Features
- Add, edit and delete applications; update their status
- Dashboard totals, a progress trail on each application and sorting by follow-up date
- Filter by status, with counts; search by company or role
- Highlight due follow-ups for open applications
- Validation in the browser and on the server, with error messages

## Stack and architecture
React 18 (Vite) → REST API (Express 5) → Mongoose → MongoDB. Requires Node.js 22+.

    client/src   App (state), ApplicationForm, ApplicationList, api.js
    server/src   server.js (startup), app.js (routes, errors), model.js
    server/test  API error-case tests

| Method | Path | Purpose |
|---|---|---|
| GET | /api/applications?status= | List |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Run
Start MongoDB locally, or use a MongoDB Atlas connection string.

    cd server && npm install && cp .env.example .env && npm start
    cd client && npm install && npm run dev     # second terminal

Open http://localhost:5173. Run tests with `npm test` in `server`.

## Testing
Automated tests cover invalid input and unknown routes. Check these by hand with MongoDB running:
- [ ] Add, then refresh: the entry persists
- [ ] Change status, then refresh
- [ ] Delete
- [ ] Past follow-up date is highlighted
- [ ] Stop the API: the page shows an error

## Known limitations
- No login: anyone who can reach the API can read and change the data
- No pagination; search runs in the browser
- The dev proxy is set up for local use; there is no production deployment setup
- The server does not report an error if its port is already in use

## Screenshots
![Dashboard](screenshots/dashboard.png)


## AI development experience
Claude generated the initial code and UI design, and helped with setup and debugging.
I then used Code0 (CodeZero) with a free OpenRouter model for these tasks.

### 1. Understanding the request flow
- **How Code0 helped:** Traced a POST request from the form to the Mongoose model.
- **What I verified:** pick() only filters fields; Mongoose does the validation. Code0 left out the Vite proxy.
- **Outcome:** I understand the full request flow.

### 2. Notes character counter
- **How Code0 helped:** Added a "x / 500 characters" counter.
- **What I verified:** Its first edit had a syntax error and it rewrote the file. I checked the diff and tested it.
- **Outcome:** The counter updates while typing and resets after adding.

### 3. Validation review
- **How Code0 helped:** Suggested minimum length, format and date range checks.
- **What I verified:** Its whitespace claim was wrong. With Claude's help, I found that status accepted null.
- **Outcome:** I made status required and confirmed the API rejects null.
