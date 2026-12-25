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

## Screenshots
_TODO: add screenshots of the list, a due follow-up and an error message._

## AI development experience
I used Claude to generate the initial code.

_TODO: record 3–5 real Code0 sessions._

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| | | | |
