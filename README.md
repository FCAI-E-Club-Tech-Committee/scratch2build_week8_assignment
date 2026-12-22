# Scratch2build Week #8 - Assignment #8

Full-Stack CRUD Integration & Postman Verification: connect a client UI on port `3000` to an Express API on port `5000`, as part of the scratch2build program (Week 8, Milestone 2 finale).

> **Deadline:** Friday midnight cutoff · **Deliverable:** working full-stack CRUD UI ↔ Express API + exported `docs/postman_collection.json` + peer code review

## Features
Once you implement the assignment, it will:
- Serve a CRUD API on `http://localhost:5000` with `cors()` and `express.json()` registered before the routes
- Keep data in `server/data/activities.json`, so records survive a server restart
- Show a client UI on `http://localhost:3000` with Loading, Empty, Success and Error states
- Call the API through a modular `fetch()` client with `response.ok` guards
- Delete optimistically in the UI and roll back if the server fails
- Ship an exported Postman collection that covers CRUD and the `400` / `404` cases

## Tech Stack
Node.js v20+ (ESM, `"type": "module"`) · Express v4.x · `cors` · `fs/promises` · Fetch API · Postman · Chrome DevTools · Git & GitHub

## Project Structure
- `server/server.js` — Express API with `cors()`, `express.json()` and the full CRUD routes
- `server/data/activities.json` — persistent JSON file store (survives server restarts)
- `client/index.html` — portal UI shell (Loading / Empty / Success / Error containers)
- `client/styles.css` — clean dark-slate responsive styling
- `client/services/apiService.js` — modular `fetch()` HTTP client with `response.ok` guards
- `client/app.js` — state sync, CRUD handlers and optimistic `DELETE` with rollback
- `docs/postman_collection.json` — exported Postman v2.1 test suite covering CRUD + `400` / `404` cases
- `package.json` — root scripts `start:server` and `start:client`
- `.gitignore` — must ignore `node_modules/` and `.env`
- `README.md` — this file
- `.github/PULL_REQUEST_TEMPLATE.md` — template used for every Pull Request (mandatory Concept Explanation and DevTools verification checklist)

## Run Locally
1. **Fork** this repository on GitHub.
2. Clone your fork and create your branch **before** writing any code:

   ```bash
   git clone https://github.com/<your-username>/scratch2build_week8_assignment.git
   cd scratch2build_week8_assignment
   git checkout -b feature/yourname-fullstack-crud
   code .
   ```

3. Fill in `package.json` with `"type": "module"`, the `start:server` and `start:client` scripts, and the `cors` and `express` dependencies, then install:

   ```bash
   npm install
   ```

4. Run the two servers in two separate terminals:

   ```bash
   npm run start:server
   npm run start:client
   ```

   The API runs on `http://localhost:5000` and the client UI on `http://localhost:3000`.

## Your Task

| # | Requirement | Expected behavior |
| --- | --- | --- |
| 1 | Register `cors({ origin: "http://localhost:3000" })` and `express.json()` in `server/server.js` **above all route handlers** | The browser sends no CORS errors, and `Access-Control-Allow-Origin: http://localhost:3000` shows in DevTools → Network |
| 2 | Implement the 4 CRUD routes on `/api/activities` | `GET` `200` · `POST` `201` / `400` · `PUT` `200` / `404` · `DELETE` `200` / `404` |
| 3 | Persist the records in `server/data/activities.json` | A record created with `POST` is still returned by `GET` after you restart Node |
| 4 | Build the client UI in `client/index.html`, `client/styles.css` and `client/app.js` | The UI handles Loading, Empty, Success and Error states |
| 5 | Write the HTTP client in `client/services/apiService.js` | Every request goes through `fetch()` with `response.ok` guards |
| 6 | Make `DELETE` in `client/app.js` optimistic | The item disappears immediately, and the UI rolls back if the server fails |
| 7 | Export your Postman collection to `docs/postman_collection.json` | It imports cleanly in Postman and has valid requests for all CRUD routes and the `400` / `404` cases |
| 8 | Review a squadmate's Pull Request | At least 1 constructive inline comment |

## Verify Before You Push
- [x ] **CORS and middleware:** Express runs cleanly on `http://localhost:5000` with `cors({ origin: "http://localhost:3000" })` and `express.json()` registered before the routes.
- [ x] **CRUD routes:** all 4 work (`GET` 200, `POST` 201/400, `PUT` 200/404, `DELETE` 200/404).
- [ x] **DevTools:** Network confirms `Access-Control-Allow-Origin: http://localhost:3000`, with zero CORS console errors.
- [ x] **UI states:** the client UI handles Loading, Empty, Success and Error states.
- [ x] **Postman:** the exported collection is committed at `docs/postman_collection.json`.
- [ x] **Persistence:** a record created with `POST` is still returned by `GET` after you restart Node.
- [ x] **Git hygiene:** `node_modules/` is not committed and you worked on a `feature/*` branch.
- [ x] **Peer review:** you left 1 constructive inline comment on a squadmate's PR.

## Git Workflow
- `main` is never pushed to directly.
- Every feature lives on its own `feature/*` branch with small commits and Conventional Commit messages.
- Changes reach `main` only through a Pull Request.

### Submit
1. Open a Pull Request targeting `main`.
2. Fill in the template, including the **2-sentence Concept Explanation** in the PR description.
3. Review a squadmate's PR and leave at least **1 constructive inline comment**.

## Optional Bonus
- Add automated Postman test script assertions to your collection

## Blocked? Follow the 4-Step Unblocking Rule
1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Thunder Client**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord, not just a screenshot of the error.
