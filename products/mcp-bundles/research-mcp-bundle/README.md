# Research MCP Bundle

Pre-configured MCP servers for web search, PDF parsing, and database queries. Everything a research agent needs to gather and analyze information.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Brave Search** | Web search with snippets and URLs (2,000 free queries/month) |
| **PDF Reader** | Extract text, tables, and metadata from PDF documents |
| **Database** | Query PostgreSQL databases (read-only by default) |

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API keys and connection strings interactively.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export BRAVE_API_KEY="BSA-your-key"
   export DATABASE_URL="postgresql://user:pass@localhost:5432/mydb"
   export DB_READ_ONLY="true"
   export MAX_FILE_SIZE_MB="50"
   ```

## Usage Tips

### Brave Search
- Free tier: 2,000 queries/month (sufficient for most research tasks)
- Returns: title, URL, snippet, and description for each result
- Use specific queries for better results (just like Google)

### PDF Reader
- Place PDF files in the `uploads/` directory
- Supports text extraction, table parsing, and metadata reading
- Max file size configurable (default: 50MB)

### Database
- Defaults to read-only mode for safety
- Set `DB_READ_ONLY=false` in `.env` if your agent needs write access
- Supports schema discovery: agent can list tables and columns
- Works with PostgreSQL; for SQLite, change the server package

## Security Notes

- Database defaults to read-only to prevent accidental modifications
- Never expose your database URL publicly
- Brave Search free tier has rate limits -- the agent handles retries
- Never commit `.env` to version control
