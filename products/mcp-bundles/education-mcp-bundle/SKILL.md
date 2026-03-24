---
name: Education MCP Bundle
description: MCP server bundle: Education MCP Bundle
slug: education-mcp-bundle
---

# Education MCP Bundle

Pre-configured MCP servers for Canvas LMS, Google Classroom, Turnitin, assessment tools, and PowerSchool SIS. A complete education technology stack that lets your AI agent manage courses, grade assignments, detect plagiarism, create assessments, and query student records.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Canvas LMS** | Course management, assignments, grading, enrollments, announcements, rubrics |
| **Google Classroom** | Coursework, rosters, announcements, submissions, guardian notifications |
| **Turnitin** | Plagiarism detection, similarity reports, submission management, originality scores |
| **Assessment Tools** | Quiz creation, item banks, rubric grading, psychometric analysis, adaptive testing |
| **PowerSchool SIS** | Student records, attendance, demographics, schedules, transcripts, GPA calculations |

## Prerequisites

- Node.js 18+ and npx
- Canvas LMS instance with API access token
- Google Workspace for Education with Classroom API enabled
- Turnitin account with API access (institutional license)
- Assessment platform API credentials
- PowerSchool SIS instance with API management access

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API tokens interactively and writes a `.env` file.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export CANVAS_API_URL="https://school.instructure.com/api/v1"
   export CANVAS_ACCESS_TOKEN="your_canvas_token"
   export GOOGLE_CLASSROOM_CREDENTIALS="/path/to/credentials.json"
   export GOOGLE_CLASSROOM_TOKEN="your_refresh_token"
   export TURNITIN_API_KEY="your_turnitin_key"
   export ASSESSMENT_API_KEY="your_assessment_key"
   export ASSESSMENT_INSTITUTION_ID="your_institution_id"
   export POWERSCHOOL_API_URL="https://school.powerschool.com"
   export POWERSCHOOL_CLIENT_ID="your_client_id"
   export POWERSCHOOL_CLIENT_SECRET="your_client_secret"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `CANVAS_API_URL` | Yes | Canvas instance API endpoint (e.g., https://school.instructure.com/api/v1) |
| `CANVAS_ACCESS_TOKEN` | Yes | Canvas personal access token |
| `GOOGLE_CLASSROOM_CREDENTIALS` | Yes | Path to Google OAuth credentials JSON file |
| `GOOGLE_CLASSROOM_TOKEN` | Yes | Google OAuth refresh token |
| `TURNITIN_API_KEY` | Yes | Turnitin integration API key |
| `TURNITIN_API_URL` | No | Turnitin API endpoint (defaults to production) |
| `ASSESSMENT_API_KEY` | Yes | Assessment platform API key |
| `ASSESSMENT_INSTITUTION_ID` | Yes | Your institution identifier |
| `POWERSCHOOL_API_URL` | Yes | PowerSchool server URL |
| `POWERSCHOOL_CLIENT_ID` | Yes | PowerSchool plugin client ID |
| `POWERSCHOOL_CLIENT_SECRET` | Yes | PowerSchool plugin client secret |

## Troubleshooting

### Canvas returns 401 Unauthorized
- Access tokens expire if set with an expiration date — regenerate from Account Settings
- Ensure the token belongs to a user with the appropriate role (teacher, admin)
- Verify the API URL includes `/api/v1` at the end

### Google Classroom permission denied
- The Classroom API must be enabled in your Google Cloud project
- Your Google Workspace admin must allow the OAuth app for your domain
- Re-run the OAuth flow if the refresh token has been revoked

### Turnitin submissions fail
- Turnitin API access requires an institutional license with API entitlements
- Supported file types: PDF, DOCX, TXT, RTF, ODT (not images or spreadsheets)
- Maximum file size is typically 100MB depending on your institution's config

### PowerSchool returns empty results
- Plugin applications need table-level permissions configured by a PowerSchool admin
- Check that the plugin is installed and enabled on your PowerSchool instance
- Client credentials expire — regenerate them if authentication fails

### Assessment tool grading errors
- Ensure rubric criteria IDs match the assignment being graded
- Item banks require the correct institution ID to access shared content
- Check the API rate limits for your subscription tier

## Compliance Notes

**FERPA**: Student education records are protected under the Family Educational Rights and Privacy Act. Ensure your institution has:
- Approved this integration through the appropriate data governance process
- Designated the AI agent as a "school official" with legitimate educational interest
- Documented the integration in your institution's FERPA directory

**COPPA**: If serving students under 13, additional parental consent requirements apply.

**Data Residency**: Verify that all services store data in compliance with your institution's data residency requirements.

## Security Notes

- Use role-based access tokens with minimum required permissions
- Never commit `.env` or credentials files to version control
- Canvas tokens should be scoped to specific courses when possible
- Rotate all API keys at the start of each academic term
- Store Google credentials JSON securely — it contains your OAuth client secret
- Audit API access logs regularly for unauthorized data access


## MCP Configuration

```json
{
  "mcpServers": {
    "canvas-lms": {
      "command": "npx",
      "args": ["-y", "@mcp/server-canvas-lms"],
      "env": {
        "CANVAS_API_URL": "${CANVAS_API_URL}",
        "CANVAS_ACCESS_TOKEN": "${CANVAS_ACCESS_TOKEN}"
      },
      "description": "Manage courses, assignments, grades, enrollments, and announcements in Canvas LMS"
    },
    "google-classroom": {
      "command": "npx",
      "args": ["-y", "@mcp/server-google-classroom"],
      "env": {
        "GOOGLE_CLASSROOM_CREDENTIALS": "${GOOGLE_CLASSROOM_CREDENTIALS}",
        "GOOGLE_CLASSROOM_TOKEN": "${GOOGLE_CLASSROOM_TOKEN}"
      },
      "description": "Create coursework, manage rosters, post announcements, and read submissions in Google Classroom"
    },
    "turnitin": {
      "command": "npx",
      "args": ["-y", "@mcp/server-turnitin"],
      "env": {
        "TURNITIN_API_KEY": "${TURNITIN_API_KEY}",
        "TURNITIN_API_URL": "${TURNITIN_API_URL:-https://api.turnitin.com/api/v1}"
      },
      "description": "Submit papers for plagiarism detection, retrieve similarity reports, and manage submission inboxes"
    },
    "assessment-tools": {
      "command": "npx",
      "args": ["-y", "@mcp/server-assessment"],
      "env": {
        "ASSESSMENT_API_KEY": "${ASSESSMENT_API_KEY}",
        "ASSESSMENT_INSTITUTION_ID": "${ASSESSMENT_INSTITUTION_ID}"
      },
      "description": "Create quizzes, grade rubrics, generate item banks, and run psychometric analysis on assessments"
    },
    "powerschool-sis": {
      "command": "npx",
      "args": ["-y", "@mcp/server-powerschool"],
      "env": {
        "POWERSCHOOL_API_URL": "${POWERSCHOOL_API_URL}",
        "POWERSCHOOL_CLIENT_ID": "${POWERSCHOOL_CLIENT_ID}",
        "POWERSCHOOL_CLIENT_SECRET": "${POWERSCHOOL_CLIENT_SECRET}"
      },
      "description": "Query student records, attendance, demographics, schedules, and transcripts from PowerSchool SIS"
    }
  }
}

```
