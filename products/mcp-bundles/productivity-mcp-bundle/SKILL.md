---
name: Productivity MCP Bundle
description: MCP server bundle: Productivity MCP Bundle
slug: productivity-mcp-bundle
---

# Productivity MCP Bundle

Pre-configured MCP servers for Slack, Gmail, and Google Calendar. Wire your AI agent into the tools you already use.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Slack** | Read channels, send messages, add reactions, search threads |
| **Gmail** | Read, compose, search, label, and archive emails |
| **Google Calendar** | Read events, create events, check availability |

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The setup script will:
1. Collect your API credentials interactively
2. Store credentials in a local `credentials/` directory
3. Generate a `.env` file with all required variables

## Manual Setup

If you prefer to configure manually:

1. Copy `mcp-config.json` to your Claude Code config directory:
   ```bash
   # For Claude Code:
   cp mcp-config.json ~/.claude/mcp-servers.json

   # For Paperclip:
   cp mcp-config.json ~/.paperclip/mcp-servers.json
   ```

2. Set environment variables (or add to `.env`):
   ```bash
   export SLACK_BOT_TOKEN="xoxb-your-token"
   export SLACK_TEAM_ID="T01234567"
   export GMAIL_CREDENTIALS_PATH="./credentials/gmail.json"
   export GCAL_CREDENTIALS_PATH="./credentials/gcal.json"
   ```

## Prerequisites

- Node.js 18+
- Slack Bot Token with scopes: `channels:read`, `channels:history`, `chat:write`, `reactions:read`
- Google OAuth 2.0 credentials with Gmail and Calendar API enabled

## Security Notes

- Never commit `credentials/` or `.env` files to git
- Add both to your `.gitignore`
- Use read-only scopes where possible
- Rotate tokens regularly


## MCP Configuration

```json
{
  "mcpServers": {
    "slack": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-slack"],
      "env": {
        "SLACK_BOT_TOKEN": "${SLACK_BOT_TOKEN}",
        "SLACK_TEAM_ID": "${SLACK_TEAM_ID}"
      },
      "description": "Read/write Slack channels, DMs, reactions, and threads"
    },
    "gmail": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-gmail"],
      "env": {
        "GMAIL_CREDENTIALS_PATH": "${GMAIL_CREDENTIALS_PATH:-./credentials/gmail.json}",
        "GMAIL_TOKEN_PATH": "${GMAIL_TOKEN_PATH:-./credentials/gmail-token.json}"
      },
      "description": "Read, compose, search, and label Gmail messages"
    },
    "google-calendar": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-google-calendar"],
      "env": {
        "GCAL_CREDENTIALS_PATH": "${GCAL_CREDENTIALS_PATH:-./credentials/gcal.json}",
        "GCAL_TOKEN_PATH": "${GCAL_TOKEN_PATH:-./credentials/gcal-token.json}"
      },
      "description": "Read events, create events, check availability on Google Calendar"
    }
  }
}

```
