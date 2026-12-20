# JobTrack — Job Application Tracker

Public source repository: [farasultana/jobtrack-mern](https://github.com/farasultana/jobtrack-mern).

JobTrack is a small MERN application for students and job seekers who need a central place to manage their applications instead of using scattered spreadsheets or notes. It solves the problem of tracking application details and changing recruitment stages.

## Features

- Create, view, edit and delete applications.
- Record company, role, location, date applied, status and notes.
- Filter by Applied, Interview, Offer or Rejected and search by company, role or location.
- View counts for each stage; click a summary card to filter the list.
- Responsive interface with feedback for success, validation, empty states and server errors.
- Store records persistently in MongoDB.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS, Fetch API |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Testing | Node.js test runner, HTTP requests |
| Development | Git and VS Code |

## Architecture

```text
React UI (client/src)
   | HTTP / JSON via Fetch API
   v
Express application (server/src/app.js)
   | routes -> request validation -> repository
   v
Mongoose model -> MongoDB database
```

```text
jobtrack/
├── client/
│   ├── src/
│   │   ├── App.jsx              # Dashboard and workflow state
│   │   ├── ApplicationForm.jsx  # Create/edit form
│   │   ├── api.js               # HTTP request handling
│   │   ├── applicationUtils.js # Status/date helpers
│   │   ├── main.jsx
│   │   └── styles.css
│   └── .env.example
├── server/
│   ├── src/
│   │   ├── index.js             # Database connection and server startup
│   │   ├── app.js               # Express configuration/error handling
│   │   ├── routes.js            # CRUD endpoints
│   │   ├── validation.js        # Input validation
│   │   └── model.js             # Mongoose schema/repository
│   ├── tests/
│   └── .env.example
└── docs/
```

### Data model

A MongoDB application document contains `_id`, `company`, `role`, `location`, `status`, `appliedDate`, `notes`, `createdAt` and `updatedAt`.

Company and role are required text; date must represent a valid calendar day; status must be one of the four permitted values. Unknown request fields are ignored.

## Installation and setup

Prerequisites: Node.js 20.19+ (22 LTS recommended), npm, Git, and a running MongoDB Community Server or a MongoDB Atlas connection.

1. Clone this repository or extract the project directory.
2. Open the project root (the folder containing this README) in VS Code.
3. Install dependencies from the root:

   ```bash
   npm install
   ```

4. Create `server/.env` by copying `server/.env.example`.

   On Windows PowerShell:

   ```powershell
   Copy-Item server/.env.example server/.env
   ```

   Use the default local MongoDB connection if MongoDB is running locally, or replace `MONGODB_URI` with your Atlas connection. Ensure the database name is `jobtrack`. Configure Atlas database credentials and IP access before connecting. Do not commit credentials.

5. Open two terminals at the project root.

   Terminal 1:

   ```bash
   npm run server
   ```

   Terminal 2:

   ```bash
   npm run client
   ```

6. Open http://localhost:5173 in your browser. Backend health check: http://localhost:5000/api/health.

The frontend defaults to http://localhost:5000/api. To change it, copy `client/.env.example` to `client/.env` and edit `VITE_API_URL`. If you change the frontend origin, update `CLIENT_ORIGIN` in the server environment as well.

## API endpoints

| Method | Path | Purpose | Success status |
|---|---|---|---|
| GET | /api/health | Check API process | 200 |
| GET | /api/applications | List applications | 200 |
| POST | /api/applications | Create an application | 201 |
| PUT | /api/applications/:id | Replace editable application fields | 200 |
| DELETE | /api/applications/:id | Delete an application | 200 |

Example request body (POST or PUT):

```json
{
  "company": "Example Company",
  "role": "Software Developer Intern",
  "location": "Hyderabad",
  "status": "Applied",
  "appliedDate": "2026-12-20",
  "notes": "Prepare DSA questions"
}
```

Invalid requests return HTTP 400 with a message and field errors when appropriate; a missing record returns 404; unexpected server errors return 500 without exposing internal details.

## Testing and verification

```bash
npm test
npm run build
npm run test:db
```

- `npm test`: automated HTTP route tests for CRUD, validations, malformed JSON, ID rules and failure handling. These use a test-only in-memory repository, so no external database is required.
- `npm run build`: compile React sources into production assets.
- `npm run test:db`: **requires configured MongoDB**; creates a uniquely named temporary document, reads it, updates status and deletes it.

Initial assisted verification: 9 automated API tests passed, the production build succeeded, and six browser verification checkpoints passed with an injected test-only in-memory repository. Live MongoDB persistence remains unverified because the database process could not start in the isolated environment. See [docs/INITIAL-VERIFICATION.md](docs/INITIAL-VERIFICATION.md).

Repeat the manual checklist in [docs/TESTING.md](docs/TESTING.md) against your configured MongoDB instance. Report only checks you personally performed; assisted verification is described separately.

## Screenshots / demonstration

Actual React dashboard captured during automated browser testing. The Express server used an injected test-only repository with four fictional records; the screenshots do not establish MongoDB persistence.

![Application dashboard](docs/dashboard.png)

See the [mobile screenshot](docs/mobile.png) for the responsive layout.

## AI development experience — Code0

The assessment requires using the Code0 VS Code extension during development. Complete [docs/CODE0-LOG.md](docs/CODE0-LOG.md) with 3–5 actual activities, explaining the prompts, assistance received, independently verified results and outcomes. Then summarize those verified activities here. Do not describe suggested prompts as completed work.

Initial project scaffolding was assisted by ChatGPT. Code0 usage and independent verification should be recorded truthfully after completing the activities.

## Known limitations

- This is a single-user, local demonstration. Authentication and multi-user authorization are not implemented; don't expose it publicly with real personal data.
- Search and filtering run in the browser on the fetched list; pagination is not implemented.
- No email reminders or external job-board integration.
- Real MongoDB persistence and the candidate’s own walkthrough still need verification in the submission environment. Assisted browser testing used the test-only repository.
