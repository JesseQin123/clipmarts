# HR MCP Bundle

Pre-configured MCP servers for Greenhouse, BambooHR, and Slack. Everything an HR agent needs to manage recruiting pipelines, employee data, and team communication.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Greenhouse** | Job postings, candidates, interviews, scorecards, offers |
| **BambooHR** | Employee directory, time-off requests, onboarding, reports |
| **Slack** | Messages, channels, conversations, team updates |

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
   export GREENHOUSE_API_KEY="your-harvest-api-key"
   export BAMBOOHR_API_KEY="your-bamboohr-key"
   export BAMBOOHR_SUBDOMAIN="yourcompany"
   export SLACK_BOT_TOKEN="xoxb-your-bot-token"
   export SLACK_TEAM_ID="T0YOUR_TEAM"
   ```

## Recommended Permissions

### Greenhouse (Harvest API)
- **Candidates** — Read & Write
- **Jobs** — Read & Write
- **Scorecards** — Read
- **Offers** — Read & Write
- **Users** — Read (for interviewer lookup)

### BambooHR
- Default API key permissions (scoped to your access level)
- Employee directory, time-off, and reporting access

### Slack (Bot Token Scopes)
- `chat:write` — Post messages
- `channels:read` — List channels
- `channels:history` — Read channel messages
- `users:read` — Look up user info
- `groups:read` — Access private channels (optional)

## Security Notes

- Never commit `.env` to version control
- Greenhouse: use Harvest API keys, not Partner keys
- BambooHR: API key inherits the creating user's permissions — use a dedicated service account
- Slack: request only the scopes you need; avoid admin-level permissions
- Rotate all tokens every 90 days
