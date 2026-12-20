## Assignment #8 — Full-Stack CRUD Integration & Postman Verification
- **Student Full Name:**
- **Capstone Squad:**
- **Feature Branch:** `feature/yourname-fullstack-crud`

## Mandatory 2-Sentence Concept Explanation
*Explain in your own words: (1) Why does the browser block requests from `:3000` to `:5000` without `cors()`, and (2) How does optimistic UI deletion handle server failures?*
> [Write your 2-sentence explanation here]

## DevTools & Postman Verification Checklist
- [ ] Express API runs cleanly on `http://localhost:5000` with `cors({ origin: "http://localhost:3000" })` and `express.json()` registered before routes
- [ ] All 4 CRUD routes work (`GET` 200, `POST` 201/400, `PUT` 200/404, `DELETE` 200/404)
- [ ] Chrome DevTools → Network confirms `Access-Control-Allow-Origin: http://localhost:3000` with zero CORS console errors
- [ ] Client UI handles Loading, Empty, Success, and Error states gracefully
- [ ] Exported Postman collection committed at `docs/postman_collection.json`
- [ ] Completed 1 constructive inline peer review on a squadmate's PR

## Tests

Tick each request you tested and write the result you got.

| Done | Request | Expected | My result |
| --- | --- | --- | --- |
| [ ] | `GET /api/activities` | `200 OK` | |
| [ ] | `POST /api/activities` with an invalid body | `400 Bad Request` | |
| [ ] | `POST /api/activities` with a valid body | `201 Created` | |
| [ ] | `PUT /api/activities/:id` with an existing id | `200 OK` | |
| [ ] | `PUT /api/activities/:id` with a missing id | `404 Not Found` | |
| [ ] | `DELETE /api/activities/:id` with an existing id | `200 OK` | |
| [ ] | `DELETE /api/activities/:id` with a missing id | `404 Not Found` | |
| [ ] | `POST` a record, restart Node (`Ctrl + C` → `npm run start:server`), then `GET /api/activities` | The saved record is still returned | |

## Screenshots

Add screenshots of your Postman results and your Chrome DevTools Console and Network → Response Headers.

## Bug Report

Fill this in only if you got stuck. Follow the 4-Step Unblocking Rule:

1. Read the **Terminal / HTTP error**.
2. Inspect the request and response in **Thunder Client**.
3. Check the **Express docs**.
4. Post a structured **Expected vs. Actual** log in Discord.

**Error message:**

**Expected:**

**Actual:**
