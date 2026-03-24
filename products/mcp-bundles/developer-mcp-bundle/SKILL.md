---
name: Developer MCP Bundle
description: MCP server bundle: Developer MCP Bundle
slug: developer-mcp-bundle
---

# Developer MCP Bundle

Pre-configured MCP servers for GitHub, Linear, and Sentry. Everything a coding agent needs to read issues, create PRs, and monitor errors.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **GitHub** | Repos, issues, PRs, actions, code search, file read/write |
| **Linear** | Issues, projects, cycles, labels, assignments |
| **Sentry** | Error events, performance metrics, release tracking |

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
   export GITHUB_TOKEN="ghp_your_token"
   export GITHUB_OWNER="your-org"
   export LINEAR_API_KEY="lin_api_your_key"
   export LINEAR_TEAM_ID="your-team-id"
   export SENTRY_AUTH_TOKEN="sntrys_your_token"
   export SENTRY_ORG="your-org"
   ```

## Recommended Permissions

### GitHub (Fine-grained token)
- **Issues**: Read & Write
- **Pull Requests**: Read & Write
- **Contents**: Read & Write (for code changes)
- **Actions**: Read (for CI status)

### Linear
- Default personal API key (read/write on your team)

### Sentry
- `project:read` — read project data
- `event:read` — read error events
- `org:read` — read organization data

## Security Notes

- Use fine-grained tokens with minimum required permissions
- Never commit `.env` to version control
- Rotate tokens every 90 days
- GitHub: scope to specific repos when possible


## MCP Configuration

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}",
        "GITHUB_OWNER": "${GITHUB_OWNER}",
        "GITHUB_REPO": "${GITHUB_REPO:-}"
      },
      "description": "Manage repos, issues, PRs, actions, and code search on GitHub"
    },
    "linear": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-linear"],
      "env": {
        "LINEAR_API_KEY": "${LINEAR_API_KEY}",
        "LINEAR_TEAM_ID": "${LINEAR_TEAM_ID}"
      },
      "description": "Read and create issues, manage projects and cycles in Linear"
    },
    "sentry": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sentry"],
      "env": {
        "SENTRY_AUTH_TOKEN": "${SENTRY_AUTH_TOKEN}",
        "SENTRY_ORG": "${SENTRY_ORG}",
        "SENTRY_PROJECT": "${SENTRY_PROJECT:-}"
      },
      "description": "Read errors, performance data, and releases from Sentry"
    }
  }
}

```
