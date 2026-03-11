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
