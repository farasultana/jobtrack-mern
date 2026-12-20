# Code0 development activity log

Complete 3–5 actual activities in VS Code using Code0. Record what really happened, not a hypothetical response. Save work and use Git to inspect changes. If Code0 provides suggestions only, describe them as suggestions and record how you checked them.

| Activity | Actual assistance received | Independent verification | Outcome |
|---|---|---|---|
| 1. Architecture walkthrough | [Fill after use] | [Your check] | [Result] |
| 2. API validation or error handling review | [Fill after use] | [Your check] | [Result] |
| 3. React workflow/accessibility review | [Fill after use] | [Your check] | [Result] |
| 4. Test development or debugging | [Fill after use] | [Your check] | [Result] |

## Suggested prompts to run in Code0 (do not treat these as completed tasks)

1. Open `server/src/routes.js`, `server/src/model.js` and `client/src/api.js` and ask:
   "Explain how a job application flows from the React form to MongoDB and back. Identify the purpose of each layer and one architectural improvement for this small project."
   Independently trace POST /api/applications and confirm corresponding files and fields.

2. Open `server/src/validation.js` and ask:
   "Review input validation for invalid or whitespace-only text, date handling, unknown keys and invalid statuses. Suggest one small maintainable improvement, explaining why. Do not change the API contract."
   Review the diff, then run `npm test` and manually send an invalid request.

3. Open `client/src/ApplicationForm.jsx` and ask:
   "Review this React form for accessible labels, error messages, and duplicate submission. Recommend or implement one small accessible usability improvement."
   Run `npm run build`, then open the browser and confirm the form still works.

4. Open `server/tests/api.test.js` and ask:
   "Identify one missing edge case and add a focused automated HTTP test. Explain the expected response and how the test proves it."
   Inspect the test and independently run `npm test`; note the exact pass/fail count.

Extra activity if useful: Ask Code0 to diagnose a REAL error you encounter, record the error, suggested fix, and command or browser test confirming the fix.

## Evidence

If the extension permits it, include screenshots of the actual Code0 interaction (hide any secrets). Save them under `docs/` and link to them from the README or this log. Keep notes short and use your own words.
