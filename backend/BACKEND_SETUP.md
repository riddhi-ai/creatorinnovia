# Creator Innovia — modular backend (local development)

## Installation

All eight Python files belong directly inside the **existing backend folder**.

- main.py — creates FastAPI, registers routers, manages startup/indexes and error handlers
- database.py — loads the existing .env and connects to Atlas
- auth.py — existing registration, login, session and logout routes
- models.py — request validation schemas
- expenses.py — creator-only expense CRUD
- collaborations.py — campaign CRUD, assigned collaborator brief and creator payout
- tasks.py — task CRUD and assigned-member completion
- team.py — memberships and time-log management

Keep your existing backend/.env, frontend, venv and requirements.txt. No extra package is required
beyond FastAPI, Uvicorn, Pydantic v2, PyMongo and python-dotenv. Never share the .env file.

Stop Uvicorn (Ctrl+C). Close or revert stale editor tabs first, after preserving any unsaved edits.
Save a separate backup of your project files. Copy all eight files together into backend with their
exact filenames (rename files if the browser adds numbered suffixes). Do NOT copy .env from elsewhere.

### Optional: install from ZIP without copying through the clipboard

Extract the ZIP so the folder `creatorinnovia-modular-backend` is in Downloads. Open PowerShell
at the root of your existing project (where backend and frontend are both visible). Run:

```powershell
$source = "$env:USERPROFILE\Downloads\creatorinnovia-modular-backend"
$names = @("main.py","database.py","auth.py","expenses.py","collaborations.py","tasks.py","team.py","models.py")
foreach ($name in $names) {
    if (!(Test-Path (Join-Path $source $name))) {
        throw "Missing downloaded file: $name"
    }
}
foreach ($name in $names) {
    $src = Join-Path $source $name
    $dst = Join-Path "backend" $name
    $new = Get-Content -LiteralPath $src -Raw -Encoding UTF8
    if (Test-Path $dst) {
        $old = Get-Content -LiteralPath $dst -Encoding UTF8 | ForEach-Object { "# " + $_ }
        Set-Content -LiteralPath $dst -Encoding UTF8 -Value ($new + "`r`n`r`n# OLD CODE BACKUP`r`n" + ($old -join "`r`n"))
    } else {
        Copy-Item -LiteralPath $src -Destination $dst
    }
}
```

This puts complete new files on disk and keeps previous file content as Python comments. Do not save
obsolete editor buffers on top of these files. Keep the existing .env unchanged unless configuring
the optional invite code. Existing DB_NAME defaults to creatorinnovia_dev only if not set.

### Verify and start

From the project root with the original root venv:

```powershell
.\venv\Scripts\Activate.ps1
python -m pip install fastapi uvicorn pymongo python-dotenv
python -m py_compile backend/main.py backend/database.py backend/auth.py backend/models.py backend/expenses.py backend/collaborations.py backend/tasks.py backend/team.py
cd backend
python -m uvicorn main:app --reload
```

Open http://127.0.0.1:8000/docs. The health endpoint is GET /health.
The /auth/register, /auth/login, /auth/me and /auth/logout URLs, scrypt password hash format
and /auth session cookie path remain compatible with previous accounts and sessions.
All protected feature URLs intentionally start with /auth/ for cookie compatibility.

## Testing with Postman

Use http://127.0.0.1:8000 plus the paths below, Body > raw > JSON for requests with a body.
Use your existing creator login details and keep Postman's cookie jar enabled.
All IDs should be taken from the responses to the creation requests, not invented.

### Auth

POST /auth/login:
```json
{
  "email": "creator-test@example.com",
  "password": "River-Sky-Willow-42!",
  "role": "creator"
}
```
The password above is the earlier disposable demo password, not for production.
GET /auth/me should return 200. POST /auth/logout requires no body. GET /auth/me
after logout should return 401. Log in again before testing below.

### Expenses

POST /auth/expenses:
```json
{
  "desc": "Video editing software",
  "collab": "Sample Studio",
  "category": "Editing",
  "amount": 2500,
  "date": "2026-12-18"
}
```
Expect 201 and an id. Use GET /auth/expenses to list, GET /auth/expenses/{id} to read,
PUT /auth/expenses/{id} with the full body to update, DELETE /auth/expenses/{id} to delete.
A negative amount returns 422; unauthenticated access returns 401; member/collaborator returns 403.
Other creators cannot access your records. The collab field is a label for compatibility
with the earlier expense demo, not a foreign key; changing campaign names won't rewrite it.

### Collaborations

POST /auth/collaborations (as creator):
```json
{
  "brand": "Sample Studio",
  "tagline": "Winter campaign",
  "platform": "Instagram",
  "status": "In progress",
  "dueDate": "2027-01-10",
  "fee": 20000,
  "received": 0,
  "briefNotes": "Create a short lifestyle reel"
}
```
Save campaign id. If a collaborator already has a registered account, add the optional
"collaborator_email": "brand@studio.example.com" field to the POST or full PUT body.
Omit or set null if none is assigned. Only the assigned collaborator can see/edit that brief.

GET /auth/collaborations and GET /auth/collaborations/{id} return authorized campaigns.
PUT /auth/collaborations/{id} uses full body. DELETE removes only an owned campaign with
no linked tasks or time logs. PATCH /auth/collaborations/{id}/payout accepts {"received": 10000}.
PATCH /auth/collaborations/{id}/brief accepts:
```json
{
  "tagline": "Updated campaign",
  "dueDate": "2027-01-12",
  "briefNotes": "Please update creative direction."
}
```
Payout cannot exceed fee. Team Members can read their granted workspace's campaigns without fees.
Creator and assigned collaborator can update briefs. Only Creator can record payouts.

### Team members

To register a member, set the optional private TEAM_INVITE_CODE in backend/.env, generated
with PowerShell `[guid]::NewGuid().ToString("N")`. Restart Uvicorn after changing .env.
Register through unchanged /auth/register with role "member", the code as role_proof,
and a disposable email/password. The member's account does NOT itself grant access to a creator workspace.
A creator must explicitly add the member after registration:

POST /auth/team/members:
```json
{"member_email": "member@example.com"}
```

GET /auth/team/members shows your team or your memberships. DELETE /auth/team/members/{membership_id}
revokes the grant. The creator must know the existing registered Team Member's email.
Duplicate grant returns 409. Removed members lose access; history is retained.

### Tasks

POST /auth/tasks (as creator; insert the real collaboration ID):
```json
{
  "title": "Edit campaign reel",
  "collaboration_id": "REPLACE_WITH_CAMPAIGN_ID",
  "stage": "Editing",
  "assignee_email": "member@example.com",
  "due_date": "2027-01-09",
  "done": false
}
```
Omit assignee_email to assign yourself. A member must have been added to your workspace.
GET /auth/tasks and GET /auth/tasks/{id} show authorized tasks; PUT /auth/tasks/{id}
takes full task body; DELETE removes owned task. PATCH /auth/tasks/{id}/status accepts
{"done": true}. Assigned members can update only completion, not assign or delete tasks.

### Time logs

POST /auth/team/time-logs (creator or granted member):
```json
{
  "activity": "Editing reel",
  "collaboration_id": "REPLACE_WITH_CAMPAIGN_ID",
  "date": "2026-12-18",
  "hours": 1.5
}
```
GET /auth/team/time-logs and GET /auth/team/time-logs/{id} show authorized records.
PUT /auth/team/time-logs/{id} updates one's own log in the same workspace.
DELETE /auth/team/time-logs/{id} removes an accessible log. Member identity is inferred
from the session rather than client-provided names.

## Important

The backend is local development only. These modules add server-side role and ownership checks,
not verified identity or production security. Passwords and session token hashes remain compatible
with earlier saved users. Before deployment add HTTPS, secure cookies, rate limiting, verified email/
brand identities, real per-workspace invitations, audit logging and concurrency safeguards; remove /test.
The existing JS dashboard still uses local browser demo data. This backend makes the APIs available,
but connecting the dashboard views and forms to them is the next separate step. Existing demo data
is not migrated automatically. Your existing GUI and authentication API need not be rewritten.
Team access uses registered emails and creator grants; a collaborator is assigned per campaign.
The original role value "member" remains unchanged.

The code passed Python syntax checks and 64 API checks with an in-memory MongoDB stand-in.
The test stand-in is not Atlas; actual requests in Postman and the local browser must still be tested.
